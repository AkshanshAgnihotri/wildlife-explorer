import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  Binoculars,
  Bookmark,
  Check,
  ChevronDown,
  Compass,
  Globe2,
  Heart,
  Leaf,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
  PawPrint,
  MapPin,
  CalendarDays,
  Camera,
  UserRound,
  Trees,
  Waves,
  Bird,
} from "lucide-react";
import { clearToken, getToken, setToken, wildlifeApi } from "./services/api";
import { io } from "socket.io-client";
import {
  LiveSightingsMap,
  SightingLocationPicker,
} from "./components/SightingMap.jsx";

// Wikimedia Commons image lookup. Results are cached per species so the same
// verified image is reused on cards and the detail page. No unrelated fallback photos.
const commonsImageCache = new Map();
const curatedCommonsFileTitles = {
  "Holothuria scabra": "File:Holothuria scabra.jpg",
  "Poecilotheria metallica": "File:Adult Poecilotheria metallica Gooty Sapphire Ornamental.jpg",

  "Margaritifera margaritifera": "File:Freshwater Pearl Mussel (Margaritifera margaritifera) - Springdale, Newfoundland 2019-08-16.jpg",
  "Beddomixalus bijui": "File:Beddomixalus bijui (male calling on a tea bush in Munnar).jpg",
  "Poecilotheria hanumavilasumica": "File:Poecilotheria hanumavilasumica 51193054.jpg",
  "Nyctibatrachus deccanensis": "File:Nyctibatrachus deccanensis.jpg",
  "Cyclura nubila caymanensis": "File:CycNubCaymanensisCaptive.jpg",
  "Rhinoderma darwinii": "File:Ranita de Darwin (Rhinoderma darwinii).jpg",
};
const localDateInput = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
async function findCommonsImage(animal) {
  const key = `${animal.name}|${animal.scientific_name || ""}`;
  if (commonsImageCache.has(key)) return commonsImageCache.get(key);
  const curatedFileTitle = curatedCommonsFileTitles[animal.scientific_name];

  if (curatedFileTitle) {
    try {
      const curatedParams = new URLSearchParams({
        action: "query",
        titles: curatedFileTitle,
        prop: "imageinfo",
        iiprop: "url|mime|extmetadata",
        iiurlwidth: "1200",
        format: "json",
        origin: "*",
      });

      const curatedResponse = await fetch(
        `https://commons.wikimedia.org/w/api.php?${curatedParams}`
      );

      if (curatedResponse.ok) {
        const curatedData = await curatedResponse.json();
        const curatedPage = Object.values(
          curatedData.query?.pages || {}
        )[0];

        const curatedInfo = curatedPage?.imageinfo?.[0];
        const curatedMetadata = curatedInfo?.extmetadata || {};
        const curatedUrl = curatedInfo?.thumburl || curatedInfo?.url;

        if (curatedUrl) {
          const attribution = [
            curatedMetadata.Artist?.value,
            curatedMetadata.LicenseShortName?.value,
          ]
            .filter(Boolean)
            .map(value => value.replace(/<[^>]*>/g, "").trim())
            .join(" · ");

          const curatedImage = {
            url: curatedUrl,
            source: curatedPage.title,
            attribution,
          };

          commonsImageCache.set(key, curatedImage);
          return curatedImage;
        }
      }
    } catch (error) {
      console.warn("Curated Commons image unavailable:", error);
    }
  }

  try {
    const params = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrnamespace: "6",
      gsrsearch: `${animal.name} ${animal.scientific_name || ""}`.trim(),
      gsrlimit: "10",
      prop: "imageinfo",
      iiprop: "url|mime|extmetadata",
      iiurlwidth: "1200",
      format: "json",
      origin: "*",
    });
    const response = await fetch(
      `https://commons.wikimedia.org/w/api.php?${params}`,
    );
    if (!response.ok)
      throw new Error(`Wikimedia request failed (${response.status})`);
    const data = await response.json();
    const pages = Object.values(data.query?.pages || []);
    const normalized = animal.name
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2);
    const scientific = (animal.scientific_name || "")
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 3);
    const ranked = pages
      .map((page) => {
        const title = (page.title || "").toLowerCase();
        const matches = normalized.filter((word) =>
          title.includes(word),
        ).length;
        const scientificMatches = scientific.filter((word) =>
          title.includes(word),
        ).length;
        return { page, matches, scientificMatches };
      })
      .sort(
        (a, b) =>
          b.matches - a.matches || b.scientificMatches - a.scientificMatches,
      );
    // Never substitute a different species photo just to fill the card.
    const chosen = ranked.find(
      (item) =>
        item.matches === normalized.length || item.scientificMatches >= 1,
    )?.page;
    const info = chosen?.imageinfo?.[0];
    const result = info?.thumburl || info?.url || null;
    const metadata = info?.extmetadata || {};
    const attribution = [
      metadata.Artist?.value,
      metadata.LicenseShortName?.value,
    ]
      .filter(Boolean)
      .map((value) => value.replace(/<[^>]*>/g, ""))
      .join(" · ");
    const image = result
      ? { url: result, source: chosen.title, attribution }
      : null;
    commonsImageCache.set(key, image);
    return image;
  } catch (error) {
    console.warn(`Could not load Wikimedia image for ${animal.name}:`, error);
    commonsImageCache.set(key, null);
    return null;
  }
}

const commonsGalleryCache = new Map();

function cleanCommonsText(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

async function findCommonsGallery(animal) {
  const cacheKey = `${animal.name}|${animal.scientific_name || ""}`;

  if (commonsGalleryCache.has(cacheKey)) {
    return commonsGalleryCache.get(cacheKey);
  }

  try {
    const params = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrnamespace: "6",
      gsrsearch: animal.name,
      gsrlimit: "30",
      prop: "imageinfo",
     iiprop: "url|mime|extmetadata",
      iiurlwidth: "1200",
      iiextmetadatafilter:
        "LicenseShortName|LicenseUrl|Artist|Credit|ImageDescription",
      format: "json",
      origin: "*",
    });

    const response = await fetch(
      `https://commons.wikimedia.org/w/api.php?${params}`
    );

    if (!response.ok) {
      throw new Error("Wikimedia gallery request failed");
    }

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    const tokens = animal.name
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const results = pages.map((page) => {
      const info = page.imageinfo?.[0];
      const metadata = info?.extmetadata || {};

      const description = cleanCommonsText(
        metadata.ImageDescription?.value || ""
      );

      const title = cleanCommonsText(page.title);

      const searchable = `${title} ${description}`.toLowerCase();

      const matches = tokens.filter((token) =>
        searchable.includes(token)
      ).length;

      const license = cleanCommonsText(
        metadata.LicenseShortName?.value || ""
      );

      const credit = cleanCommonsText(
        metadata.Artist?.value ||
        metadata.Credit?.value ||
        "Creator not specified"
      );

      if (
        !info?.thumburl &&
        !info?.url
      ) return null;

      if (!info?.mime?.startsWith("image/")) return null;
      if (!license) return null;

      const requiredMatches = Math.min(2, tokens.length);

      if (matches < requiredMatches) return null;

      return {
        url: info.thumburl || info.url,
        alt: description || animal.name,
        caption: description
          ? description.slice(0, 150)
          : animal.name,
        credit,
        license,
        licenseUrl: metadata.LicenseUrl?.value || "",
        sourceUrl:
          `https://commons.wikimedia.org/wiki/` +
          encodeURIComponent(page.title.replaceAll(" ", "_")),
        relevance: matches,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.relevance - a.relevance);

    const uniqueResults = [
      ...new Map(
        results.map((item) => [item.url, item])
      ).values(),
    ].slice(0, 4);

    commonsGalleryCache.set(cacheKey, uniqueResults);

    return uniqueResults;
  } catch (error) {
    console.error(
      `Gallery unavailable for ${animal.name}:`,
      error
    );

    return [];
  }
}

function AnimalPhoto({ animal, className = "", alt, style }) {
  const [image, setImage] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    setImage(null);
    setFailed(false);
    findCommonsImage(animal).then((result) => {
      if (active) setImage(result);
    });
    return () => {
      active = false;
    };
  }, [animal.id, animal.name, animal.scientific_name]);
  if (!image || failed)
    return (
      <div
        className={`animal-photo-placeholder ${className}`}
        role="img"
        aria-label={`${animal.name} photograph unavailable`}
      >
        <span>{animal.name}</span>
        <small>Photo not available yet</small>
      </div>
    );
  return (
    <img
      className={className}
      src={image.url}
      alt={alt || animal.name}
      style={style}
      loading="lazy"
      title={[animal.name, image.source, image.attribution]
        .filter(Boolean)
        .join(" — ")}
      onError={() => setFailed(true)}
    />
  );
}
const statusClass = (status = "") => status.toLowerCase().replaceAll(" ", "-");

function Header({ user, onAuth, onLogout }) {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const habitat = location.pathname.split("/")[2];
  const habitatClass = ["rainforest", "grasslands", "ocean", "arctic"].includes(
    habitat,
  )
    ? `header-${habitat}`
    : "";
  return (
    <header className={`header ${habitatClass}`}>
      <div className="header-inner wrap">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <Leaf size={18} />
          </span>
          <span>
            WILD<span>LIFE</span>
            <small>EXPLORER</small>
          </span>
        </Link>
        <button
          className="mobile-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav className={menu ? "nav open" : "nav"}>
          <NavLink to="/" end onClick={() => setMenu(false)}>
            Home
          </NavLink>
          <NavLink to="/explore" onClick={() => setMenu(false)}>
            Explore species
          </NavLink>
          <NavLink to="/sightings" onClick={() => setMenu(false)}>
            Field notes
          </NavLink>
          <NavLink to="/favorites" onClick={() => setMenu(false)}>
            Saved
          </NavLink>
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <span className="user-chip">
                <span>{user.username?.slice(0, 1).toUpperCase()}</span>
                {user.username}
              </span>
              <button className="icon-btn" title="Log out" onClick={onLogout}>
                <LogOut size={17} />
              </button>
            </>
          ) : (
            <button
              className="button button-small button-outline"
              onClick={() => onAuth("login")}
            >
              Sign in <ArrowRight size={15} />
            </button>
          )}
          <button
            className="button button-small button-lime"
            onClick={() =>
              user
                ? document
                    .getElementById("sighting-quick")
                    ?.scrollIntoView({ behavior: "smooth" })
                : onAuth("register")
            }
          >
            Join the wild <ArrowDownRight size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span />
      {children}
    </div>
  );
}
function AnimalCard({ animal, favorite, onFavorite, themeClass = "" }) {
  return (
    <article className={`animal-card ${themeClass}`}>
      <Link to={`/animals/${animal.id}`} className="animal-image">
        <AnimalPhoto animal={animal} alt={animal.name} />
        <span className="image-category">{animal.category}</span>
        <span
          className={`status-pill ${statusClass(animal.conservation_status)}`}
        >
          {animal.conservation_status}
        </span>
      </Link>
      <div className="animal-card-body">
        <div className="animal-card-heading">
          <div>
            <h3>
              <Link to={`/animals/${animal.id}`}>{animal.name}</Link>
            </h3>
            <p className="latin">{animal.scientific_name}</p>
          </div>
          <button
            className={`heart-btn ${favorite ? "selected" : ""}`}
            onClick={() => onFavorite(animal)}
            aria-label="Save animal"
          >
            <Heart size={18} fill={favorite ? "currentColor" : "none"} />
          </button>
        </div>
        <p className="card-description">{animal.description}</p>
        <div className="card-meta">
          <span>
            <MapPin size={13} />
            {animal.habitat}
          </span>
          <Link to={`/animals/${animal.id}`} className="text-link">
            Explore profile <ArrowUpRightIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}
function ArrowUpRightIcon() {
  return <ArrowDownRight size={15} className="rotate-icon" />;
}
function Home({ animals, stats, loading, favoriteIds, onFavorite }) {
  const featured = animals.slice(0, 3);
  return (
    <>
      <section className="hero-home">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-inner wrap">
          <SectionLabel>A FIELD GUIDE TO THE LIVING WORLD</SectionLabel>
          <h1>
            There is more
            <br />
            to the <em>wild.</em>
          </h1>
          <p className="hero-lede">
            Meet the remarkable species that share our planet. Discover their
            habitats, understand their stories, and find your place in
            protecting the natural world.
          </p>
          <div className="hero-buttons">
            <Link to="/explore" className="button button-lime">
              Explore the species <ArrowRight size={16} />
            </Link>
            <Link to="/sightings" className="button button-glass">
              Visit field notes <ArrowDownRight size={16} />
            </Link>
          </div>
          <div className="hero-footnote">
            <span className="pulse-dot" /> A living catalogue of Earth's
            biodiversity
          </div>
        </div>
        <div className="hero-index">
          01 <i /> THE NATURAL WORLD
        </div>
        <div className="hero-scroll">
          SCROLL TO DISCOVER <span />
        </div>
      </section>
      <section className="stats-band wrap">
        <div className="stats-intro">
          <SectionLabel>THE BIG PICTURE</SectionLabel>
          <p>
            Every number represents
            <br />a world worth protecting.
          </p>
        </div>
        {[
          [
            "Species catalogued",
            stats?.totalAnimals ?? animals.length,
            "PawPrint",
          ],
          ["Species at risk", stats?.atRisk ?? "—", "ShieldCheck"],
          ["Field observations", stats?.totalSightings ?? "—", "Binoculars"],
          ["Wildlife explorers", stats?.totalExplorers ?? "—", "Globe2"],
        ].map(([label, value, Icon]) => (
          <div className="stat-item" key={label}>
            <strong>{String(value).padStart(2, "0")}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>
      <section className="home-feature wrap">
        <div className="section-heading">
          <div>
            <SectionLabel>CURATED ENCOUNTERS</SectionLabel>
            <h2>
              Meet a few of our
              <br />
              <em>favourite neighbours.</em>
            </h2>
          </div>
          <Link to="/explore" className="text-link">
            View all species <ArrowRight size={16} />
          </Link>
        </div>
        <div className="animal-grid feature-grid">
          {featured.map((a) => (
            <AnimalCard
              key={a.id}
              animal={a}
              favorite={favoriteIds.has(a.id)}
              onFavorite={onFavorite}
            />
          ))}
        </div>
      </section>

      <section className="habitat-section">
        <div className="wrap">
          <div className="habitat-heading">
            <div>
              <SectionLabel>DISCOVER THEIR WORLD</SectionLabel>
              <h2>
                Every habitat holds
                <br />
                <em>a different story.</em>
              </h2>
            </div>
            <p>
              From ancient forests to the deepest oceans, discover the
              extraordinary places wildlife calls home.
            </p>
          </div>

          <div className="habitat-grid">
            <Link
              to="/habitats/rainforest"
              className="habitat-card habitat-rainforest"
            >
              <span className="habitat-number">01 / FORESTS</span>
              <div className="habitat-info">
                <h3>
                  Tropical
                  <br />
                  Rainforests
                </h3>
                <span>
                  Explore the wild <ArrowUpRightIcon />
                </span>
              </div>
            </Link>

            <Link
              to="/habitats/grasslands"
              className="habitat-card habitat-grassland"
            >
              <span className="habitat-number">02 / GRASSLANDS</span>
              <div className="habitat-info">
                <h3>
                  Open
                  <br />
                  Grasslands
                </h3>
                <span>
                  Explore the wild <ArrowUpRightIcon />
                </span>
              </div>
            </Link>

            <Link to="/habitats/ocean" className="habitat-card habitat-ocean">
              <span className="habitat-number">03 / OCEANS</span>
              <div className="habitat-info">
                <h3>
                  Ocean
                  <br />
                  Depths
                </h3>
                <span>
                  Explore the wild <ArrowUpRightIcon />
                </span>
              </div>
            </Link>

            <Link to="/habitats/arctic" className="habitat-card habitat-arctic">
              <span className="habitat-number">04 / POLAR</span>
              <div className="habitat-info">
                <h3>
                  Arctic
                  <br />
                  Wilderness
                </h3>
                <span>
                  Explore the wild <ArrowUpRightIcon />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-image" />
        <div className="mission-copy">
          <SectionLabel>OUR SHARED RESPONSIBILITY</SectionLabel>
          <h2>
            Wonder is where
            <br />
            <em>conservation begins.</em>
          </h2>
          <p>
            Knowledge changes the way we see the natural world. The more we
            understand wildlife, the more we can do to protect it.
          </p>
          <Link className="text-link" to="/explore">
            Start learning <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="home-cta wrap" id="sighting-quick">
        <div>
          <SectionLabel>HAVE YOU SEEN SOMETHING WILD?</SectionLabel>
          <h2>
            Every sighting tells
            <br />a <em>story.</em>
          </h2>
          <p>
            Share a wildlife encounter and add your observation to our growing
            community field notes.
          </p>
        </div>
        <Link to="/sightings" className="button button-lime">
          Explore field notes <ArrowRight size={16} />
        </Link>
      </section>
      <Footer />
    </>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <Leaf size={17} />
          </span>
          <span>
            WILD<span>LIFE</span>
            <small>EXPLORER</small>
          </span>
        </Link>
        <p>Explore with curiosity. Protect with purpose.</p>
        <span>© 2026 Wildlife Explorer</span>
      </div>
    </footer>
  );
}
function Explore({ animals, loading, favoriteIds, onFavorite }) {
  const [search, setSearch] = useState(""),
    [category, setCategory] = useState("All"),
    [habitat, setHabitat] = useState("All"),
    [status, setStatus] = useState("All"),
    [sort, setSort] = useState("name");
  const categories = ["All", ...new Set(animals.map((a) => a.category))];
  const habitats = ["All", ...new Set(animals.map((a) => a.habitat))];
  const statuses = [
    "All",
    ...new Set(animals.map((a) => a.conservation_status)),
  ];
  const filtered = useMemo(
    () =>
      animals
        .filter(
          (a) =>
            `${a.name} ${a.scientific_name} ${a.description}`
              .toLowerCase()
              .includes(search.toLowerCase()) &&
            (category === "All" || a.category === category) &&
            (habitat === "All" || a.habitat === habitat) &&
            (status === "All" || a.conservation_status === status),
        )
        .sort((a, b) =>
          sort === "name"
            ? a.name.localeCompare(b.name)
            : a.conservation_status.localeCompare(b.conservation_status),
        ),
    [animals, search, category, habitat, status, sort],
  );
  return (
    <>
      <main className="page wrap">
        <div className="page-top">
          <div>
            <SectionLabel>THE FIELD GUIDE / SPECIES INDEX</SectionLabel>
            <h1>
              Explore the <em>species.</em>
            </h1>
            <p>Get closer to the lives behind the names.</p>
          </div>
          <div className="page-count">
            <strong>{filtered.length.toString().padStart(2, "0")}</strong>
            <span>
              SPECIES
              <br />
              IN THE GUIDE
            </span>
          </div>
        </div>
        <div className="filter-panel">
          <label className="search-field">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search species, scientific names, habitats..."
            />
          </label>
          <div className="filter-row">
            <label>
              <span>CLASS</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              <span>HABITAT</span>
              <select
                value={habitat}
                onChange={(e) => setHabitat(e.target.value)}
              >
                {habitats.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              <span>CONSERVATION</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {statuses.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              <span>SORT BY</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="name">Name A–Z</option>
                <option value="status">Conservation status</option>
              </select>
            </label>
            <button
              className="reset-button"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setHabitat("All");
                setStatus("All");
                setSort("name");
              }}
            >
              <SlidersHorizontal size={15} /> Reset
            </button>
          </div>
        </div>
        {loading ? (
          <div className="loading">Preparing the field guide…</div>
        ) : filtered.length ? (
          <div className="animal-grid explore-grid">
            {filtered.map((a) => (
              <AnimalCard
                key={a.id}
                animal={a}
                favorite={favoriteIds.has(a.id)}
                onFavorite={onFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <PawPrint size={32} />
            <h3>No species found</h3>
            <p>Try a different search or clear your filters.</p>
          </div>
        )}
        <div className="catalog-note">
          <Leaf size={17} /> Species information is provided for education and
          awareness. Conservation status should be checked against current IUCN
          assessments.
        </div>
      </main>
      <Footer />
    </>
  );
}

function HabitatPage({ animals, loading, favoriteIds, onFavorite }) {
  const { habitat } = useParams();

  const habitatInfo = {
    rainforest: {
      name: "Tropical Rainforests",
      filter: "Rainforest",
      subtitle: "Discover life beneath the endless green canopy.",
    },
    grasslands: {
      name: "Open Grasslands",
      filter: "Grassland",
      subtitle: "Explore the wildlife of Earth's vast open plains.",
    },
    ocean: {
      name: "Ocean Depths",
      filter: "Ocean",
      subtitle: "Dive into the extraordinary world beneath the waves.",
    },
    arctic: {
      name: "Arctic Wilderness",
      filter: "Polar",
      subtitle: "Meet the remarkable survivors of the frozen world.",
    },
  };

  const current = habitatInfo[habitat];

  if (!current) {
    return (
      <main className="page wrap">
        <h1>Habitat not found</h1>
        <Link to="/explore" className="button button-lime">
          Explore species
        </Link>
      </main>
    );
  }

  const filtered = animals.filter(
    (animal) => animal.habitat?.toLowerCase() === current.filter.toLowerCase(),
  );

  return (
    <>
      <main className={`page wrap habitat-page habitat-page-${habitat}`}>
        <section className={`habitat-hero habitat-hero-${habitat}`}>
          <div className="habitat-hero-overlay">
            <span>WILDLIFE EXPLORER / HABITAT SERIES</span>
            <h1>{current.name}</h1>
            <p>{current.subtitle}</p>
            <div className="habitat-hero-count">
              {filtered.length.toString().padStart(2, "0")} SPECIES TO DISCOVER
            </div>
          </div>
        </section>

        <Link to="/explore" className="text-link">
          <ArrowLeft size={16} /> Back to all species
        </Link>

        {loading ? (
          <div className="loading">Discovering wildlife...</div>
        ) : filtered.length ? (
          <div className="animal-grid explore-grid">
            {filtered.map((animal) => (
              <AnimalCard
                key={animal.id}
                animal={animal}
                favorite={favoriteIds.has(animal.id)}
                onFavorite={onFavorite}
                themeClass={`animal-card-${habitat}`}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <PawPrint size={32} />
            <h3>No species found here yet</h3>
            <p>More wildlife discoveries are coming soon.</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

function Detail({ favoriteIds, onFavorite }) {
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);
  const [error, setError] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [autoGallery, setAutoGallery] = useState([]);
const [galleryLoading, setGalleryLoading] = useState(false);
const [galleryMessage, setGalleryMessage] = useState("");

  useEffect(() => {
    let active = true;

    setAnimal(null);
    setError("");

    wildlifeApi
      .getAnimal(id)
      .then((response) => {
        if (active) setAnimal(response.animal);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });

    return () => {
      active = false;
    };
  }, [id]);
  useEffect(() => {
  if (!animal) return;

  const existingGallery = Array.isArray(animal.profile?.gallery)
    ? animal.profile.gallery
    : [];

  // Preserve manually curated galleries such as African Lion.
  if (existingGallery.length > 0) {
    setAutoGallery([]);
    setGalleryLoading(false);
    setGalleryMessage("");
    return;
  }

  let active = true;

  setAutoGallery([]);
  setGalleryLoading(true);
  setGalleryMessage("");

  findCommonsGallery(animal)
    .then((photos) => {
      if (!active) return;

      setAutoGallery(photos);

      if (photos.length === 0) {
        setGalleryMessage(
          "No matching openly licensed photographs were found."
        );
      }
    })
    .catch(() => {
      if (active) {
        setGalleryMessage("Photographs could not be loaded.");
      }
    })
    .finally(() => {
      if (active) setGalleryLoading(false);
    });

  return () => {
    active = false;
  };
}, [animal?.id]);

  if (error) {
    return (
      <main className="page wrap">
        <div className="empty-state">
          <h2>Species not found</h2>
          <p>{error}</p>
          <Link className="button button-lime" to="/explore">
            Back to species
          </Link>
        </div>
      </main>
    );
  }

  if (!animal) {
    return (
      <main className="loading page wrap">Preparing the species dossier…</main>
    );
  }

  const profile = animal.profile || {};
  const sections = Array.isArray(profile.sections) ? profile.sections : [];
  const amazingFacts = Array.isArray(profile.amazingFacts)
    ? profile.amazingFacts
    : [];
  const sources = Array.isArray(profile.sources) ? profile.sources : [];
  const savedGallery = Array.isArray(profile.gallery)
  ? profile.gallery
  : [];

const gallery =
  savedGallery.length > 0 ? savedGallery : autoGallery;

  const saved = favoriteIds.has(animal.id);

  const facts = [
    ["HABITAT", animal.habitat || "Not recorded"],
    ["DIET", animal.diet || "Not recorded"],
    ["LIFESPAN", animal.lifespan || "Not recorded"],
    ["ESTIMATED POPULATION", animal.population || "Not recorded"],
  ];

  return (
    <>
      <main className="detail-page">
        <section className="detail-hero">
          <AnimalPhoto
            animal={animal}
            className="detail-hero-photo"
            alt={animal.name}
            style={{
              objectPosition:
                animal.name === "Bengal Tiger" ? "center 20%" : "center",
            }}
          />

          <div className="detail-hero-shade" />

          <div className="detail-hero-content wrap">
            <Link to="/explore" className="back-link">
              <ArrowLeft size={15} />
              Back to all species
            </Link>

            <span className="detail-kicker">
              WILDLIFE EXPLORER / {animal.category} / SPECIES DOSSIER
            </span>

            <h1>{animal.name}</h1>

            <p className="detail-latin">{animal.scientific_name}</p>

            <span
              className={`status-pill ${statusClass(
                animal.conservation_status,
              )}`}
            >
              {animal.conservation_status}
            </span>
          </div>
        </section>

        <section className="species-profile-shell wrap">
          <div className="species-profile-main">
            <section className="species-intro-panel">
              <SectionLabel>THE SPECIES AT A GLANCE</SectionLabel>

              <h2>
                The story of
                <br />
                <em>{animal.name.toLowerCase()}.</em>
              </h2>

              <p>{profile.introduction || animal.description}</p>
            </section>

            <section className="species-facts">
              <SectionLabel>FIELD DATA / 01</SectionLabel>

              <div className="species-facts-grid">
                {facts.map(([label, value]) => (
                  <div className="species-fact" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </section>

            {animal.fun_fact && (
              <section className="species-highlight">
                <span>✦ FIELD NOTE</span>
                <p>{animal.fun_fact}</p>
              </section>
            )}

            {sections.length > 0 && (
              <section className="species-chapters">
                <SectionLabel>INSIDE THE FIELD GUIDE / 02</SectionLabel>

                <h2>
                  Understanding
                  <br />
                  <em>the wild.</em>
                </h2>

                {sections.map((section, index) => (
                  <article
                    className="species-chapter"
                    id={`chapter-${section.id}`}
                    key={section.id}
                  >
                    <span className="species-chapter-number">
                      {(index + 1).toString().padStart(2, "0")}
                      <i />
                      SPECIES KNOWLEDGE
                    </span>

                    <h3>{section.title}</h3>

                    {section.content
                      .split(/\n\s*\n/)
                      .map((paragraph, paragraphIndex) => (
                        <p key={`${section.id}-${paragraphIndex}`}>
                          {paragraph.trim()}
                        </p>
                      ))}
                  </article>
                ))}
              </section>
            )}

            {amazingFacts.length > 0 && (
              <section className="species-amazing">
                <SectionLabel>THE UNEXPECTED / 03</SectionLabel>

                <h2>
                  {amazingFacts.length} things
                  <br />
                  <em>worth knowing.</em>
                </h2>

                <div className="species-amazing-grid">
                  {amazingFacts.map((fact, index) => (
                    <div className="species-amazing-fact" key={index}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <p>{fact}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            
{(gallery.length > 0 || galleryLoading || galleryMessage || savedGallery.length === 0) && (
  <section className="species-gallery">
    <SectionLabel>VISUAL FIELD NOTES / 04</SectionLabel>

    <h2>
      Through the
      <br />
      <em>lens.</em>
    </h2>

    <div className="species-gallery-grid">
      {gallery.length === 0 ? (
  <p className="gallery-empty-message">
    {galleryLoading
      ? "Discovering wildlife photographs..."
      : galleryMessage || "No photographs available yet."}
  </p>
) : gallery.map((photo, index) => {
        const imageUrl =
          typeof photo === "string" ? photo : photo.url;

        return (
          <figure key={photo.sourceUrl || imageUrl || index}>
            <button
  type="button"
  className="gallery-image-button"
  onClick={() => setSelectedPhoto(photo)}
  aria-label={`Enlarge ${photo.alt || animal.name}`}
>
  <img
    src={imageUrl}
    alt={photo.alt || animal.name}
    loading="lazy"
  />
</button>

            <figcaption>
              <strong>{photo.caption || animal.name}</strong>

              {photo.credit && (
                <span className="gallery-credit">
                  Photo: {photo.credit}
                </span>
              )}

              {photo.license && (
                <span className="gallery-license">
                  License: {photo.license}
                </span>
              )}

              {photo.sourceUrl && (
                <a
                  href={photo.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View original photograph <ArrowRight size={13} />
                </a>
              )}
            </figcaption>
          </figure>
        );
      })}
    </div>
  </section>
)}



            {sources.length > 0 && (
              <section className="species-sources">
                <SectionLabel>FURTHER READING / 05</SectionLabel>
                <h2>Research & references</h2>

                {sources.map((source, index) => (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    key={index}
                  >
                    <span>{source.title}</span>
                    <ArrowRight size={16} />
                  </a>
                ))}
              </section>
            )}
          </div>

          <aside className="species-profile-aside">
            <div className="species-save-card">
              <AnimalPhoto animal={animal} alt={animal.name} />

              <div>
                <span>YOUR WILDLIFE COLLECTION</span>
                <h3>{animal.name}</h3>
                <p>
                  Keep this species close and return to its story whenever you
                  like.
                </p>

                <button
                  className={`button ${
                    saved ? "button-outline" : "button-lime"
                  }`}
                  onClick={() => onFavorite(animal)}
                >
                  <Heart size={16} fill={saved ? "currentColor" : "none"} />
                  {saved ? "Saved to collection" : "Save this species"}
                </button>
              </div>
            </div>

            <div className="species-aside-note">
              <SectionLabel>OUR PURPOSE</SectionLabel>
              <p>
                Every species has a story. Understanding it is a first step
                towards protecting the natural world.
              </p>
            </div>
          </aside>
        </section>
        {selectedPhoto && (
  <div
    className="species-lightbox"
    role="dialog"
    aria-modal="true"
    onClick={() => setSelectedPhoto(null)}
  >
    <button
      className="lightbox-close"
      onClick={() => setSelectedPhoto(null)}
      aria-label="Close photograph"
    >
      <X size={24} />
    </button>

    <div
      className="lightbox-content"
      onClick={(e) => e.stopPropagation()}
    >
      <img
        src={
          typeof selectedPhoto === "string"
            ? selectedPhoto
            : selectedPhoto.url
        }
        alt={selectedPhoto.alt || animal.name}
      />

      {selectedPhoto.caption && (
        <p>{selectedPhoto.caption}</p>
      )}

      {selectedPhoto.credit && (
        <small>
          Photo: {selectedPhoto.credit} · {selectedPhoto.license}
        </small>
      )}
    </div>
  </div>
)}
      </main>
      <Footer />
    </>
  );
}

function AuthModal({ mode, setMode, onClose, onSuccess }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result =
        mode === "login"
          ? await wildlifeApi.login({
              email: form.email,
              password: form.password,
            })
          : await wildlifeApi.register(form);
      setToken(result.token);
      onSuccess(result.user);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="auth-modal">
        <button className="modal-close" onClick={onClose}>
          <X />
        </button>
        <div className="modal-mark">
          <Leaf />
        </div>
        <SectionLabel>JOIN THE FIELD COMMUNITY</SectionLabel>
        <h2>
          {mode === "login" ? "Welcome back." : "Find your place in the wild."}
        </h2>
        <p>Save species, share sightings, and keep your discoveries close.</p>
        <div className="auth-tabs">
          <button
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Sign in
          </button>
          <button
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Create account
          </button>
        </div>
        <form onSubmit={submit}>
          {mode === "register" && (
            <label>
              Your name
              <input
                required
                minLength="3"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                placeholder="Explorer name"
              />
            </label>
          )}
          <label>
            Email address
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              required
              minLength="8"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 8 characters"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="button button-lime auth-submit" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "login"
                ? "Sign in"
                : "Create account"}{" "}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
function Favorites({ animals, favoriteIds, onFavorite, user, onAuth }) {
  const saved = animals.filter((a) => favoriteIds.has(a.id));
  return (
    <main className="page wrap">
      <div className="page-top">
        <div>
          <SectionLabel>YOUR PERSONAL COLLECTION</SectionLabel>
          <h1>
            Saved <em>species.</em>
          </h1>
          <p>Keep the remarkable creatures you want to remember close.</p>
        </div>
        <div className="page-count">
          <strong>{saved.length.toString().padStart(2, "0")}</strong>
          <span>
            SAVED
            <br />
            SPECIES
          </span>
        </div>
      </div>
      {!user ? (
        <div className="empty-state">
          <Heart size={34} />
          <h3>Your field collection starts here</h3>
          <p>Sign in to save species to your personal collection.</p>
          <button
            className="button button-lime"
            onClick={() => onAuth("login")}
          >
            Sign in <ArrowRight size={15} />
          </button>
        </div>
      ) : saved.length ? (
        <div className="animal-grid explore-grid">
          {saved.map((a) => (
            <AnimalCard
              key={a.id}
              animal={a}
              favorite
              onFavorite={onFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Bookmark size={34} />
          <h3>No saved species yet</h3>
          <p>Explore the field guide and save animals that interest you.</p>
          <Link className="button button-lime" to="/explore">
            Explore species
          </Link>
        </div>
      )}
    </main>
  );
}
function Sightings({ animals, user, onAuth }) {
  const [items, setItems] = useState([]),
    [error, setError] = useState(""),
    [form, setForm] = useState({
      animal_id: "",
      location: "",
      seen_on: localDateInput(),
      notes: "",
    }),
    [busy, setBusy] = useState(false);
  const [liveConnected, setLiveConnected] = useState(false);
  const [liveNotice, setLiveNotice] = useState("");
  const [selectedCoordinates, setSelectedCoordinates] = useState(null);
  const load = useCallback(
    () =>
      wildlifeApi
        .getSightings()
        .then((r) => setItems(r.sightings || []))
        .catch((e) => setError(e.message)),
    [],
  );
  useEffect(() => {
    load();
  }, [load]);
// Connect to the Socket.io server
useEffect(() => {
  // In development, Vite proxies /socket.io to the Express server on port 3000.
  const socket = io(import.meta.env.VITE_SOCKET_URL || window.location.origin, {
    transports: ["websocket", "polling"],
  });

  const handleConnect = () => {
    setLiveConnected(true);
    console.log("Live connection established!");
  };

  const handleDisconnect = () => {
    setLiveConnected(false);
    console.log("Live connection lost!");
  };

  const handleNewSighting = (sighting) => {
    setLiveNotice(
      `New sighting: ${sighting.animal_name || "Wildlife"} reported from ${sighting.location || "the field"}.`
    );

    load();
  };

  socket.on("connect", handleConnect);
  socket.on("disconnect", handleDisconnect);
  socket.on("sighting:new", handleNewSighting);
  socket.on("sighting:updated", load);
  socket.on("sighting:deleted", load);

  return () => {
    socket.off("connect", handleConnect);
    socket.off("disconnect", handleDisconnect);
    socket.off("sighting:new", handleNewSighting);
    socket.off("sighting:updated", load);
    socket.off("sighting:deleted", load);
    socket.disconnect();
  };
}, [load]);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
     await wildlifeApi.addSighting({
  ...form,
  animal_id: Number(form.animal_id),
  latitude: selectedCoordinates?.latitude ?? null,
  longitude: selectedCoordinates?.longitude ?? null,
});
      setForm({ ...form, location: "", notes: "" });
      setSelectedCoordinates(null);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="page wrap">
      <div className="page-top">
        <div>
          <SectionLabel>COMMUNITY FIELD JOURNAL</SectionLabel>
          <h1>
            Field <em>notes.</em>
          </h1>
          <p>Real encounters, shared by people who care about the wild.</p>
        </div>
        <div className="page-count">
          <strong>{items.length.toString().padStart(2, "0")}</strong>
          <span>
            RECENT
            <br />
            OBSERVATIONS
          </span>
        </div>
      </div>
            <LiveSightingsMap
        sightings={items}
        liveConnected={liveConnected}
      />
      <div className="sightings-layout">
        <section className="sighting-feed">
         
<div className="feed-heading">
  <h2>Recent sightings</h2>

  <div className="feed-heading-actions">
    <span
      className={`live-status ${
        liveConnected ? "is-live" : "is-offline"
      }`}
    >
      <span className="live-status-dot" />
      {liveConnected ? "LIVE" : "OFFLINE"}
    </span>

    <span>COMMUNITY JOURNAL</span>
  </div>
</div>

{liveNotice && (
  <div className="live-notice" role="status">
    <span>{liveNotice}</span>

    <button
      type="button"
      onClick={() => setLiveNotice("")}
      aria-label="Dismiss notification"
    >
      <X size={16} />
    </button>
  </div>
)}

          {error && <p className="form-error">{error}</p>}
          {items.length ? (
            items.map((s) => (
              <article className="sighting-card" key={s.id}>
                <div className="sighting-avatar">
                  <Binoculars />
                </div>
                <div>
                  <div className="sighting-title">
                    <strong>{s.animal_name || "Wildlife encounter"}</strong>
                    <span>{s.seen_on}</span>
                  </div>
                  <p>
                    <MapPin size={14} />
                    {s.location} · spotted by {s.username || "Explorer"}
                  </p>
                  {s.notes && <blockquote>{s.notes}</blockquote>}
                </div>
              </article>
            ))
          ) : (
            <div className="empty-inline">
              No field notes yet. Be the first to share an encounter.
            </div>
          )}
        </section>
        <aside className="sighting-form-card">
          <SectionLabel>ADD YOUR OBSERVATION</SectionLabel>
          <h2>
            Seen something <em>wild?</em>
          </h2>
          <p>Help grow our shared field journal.</p>
          {user ? (
            <form onSubmit={submit}>
              <label>
                Species
                <select
                  required
                  value={form.animal_id}
                  onChange={(e) =>
                    setForm({ ...form, animal_id: e.target.value })
                  }
                >
                  <option value="">Choose an animal</option>
                  {animals.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Location
                <input
                  required
                  maxLength="150"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="Where did you see it?"
                />
              </label>
              <div className="sighting-map-picker">
  <p className="eyebrow">
    SELECT SIGHTING LOCATION ON MAP
  </p>

<SightingLocationPicker
  position={selectedCoordinates}
  onChange={(coordinates) => {
    setSelectedCoordinates(coordinates);

    setForm((current) => ({
      ...current,
      location: coordinates.location || "",
    }));
  }}
/>
</div>
              <label>
                Date seen
                <input
                  required
                  type="date"
                  value={form.seen_on}
                  onChange={(e) =>
                    setForm({ ...form, seen_on: e.target.value })
                  }
                />
              </label>
              <label>
                Field notes
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows="3"
                  placeholder="Describe your encounter…"
                />
              </label>
              <button className="button button-lime" disabled={busy}>
                {busy ? "Submitting…" : "Share sighting"}{" "}
                <ArrowRight size={15} />
              </button>
            </form>
          ) : (
            <>
              <p className="auth-prompt">
                Sign in to share your wildlife encounters with the community.
              </p>
              <button
                className="button button-lime"
                onClick={() => onAuth("login")}
              >
                Sign in to contribute <ArrowRight size={15} />
              </button>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}

export default function App() {
  const [animals, setAnimals] = useState([]),
    [stats, setStats] = useState(null),
    [loading, setLoading] = useState(true),
    [user, setUser] = useState(null),
    [favoriteIds, setFavoriteIds] = useState(new Set()),
    [authMode, setAuthMode] = useState("login"),
    [authOpen, setAuthOpen] = useState(false),
    [toast, setToast] = useState("");
  useEffect(() => {
    wildlifeApi
      .getAnimals()
      .then((r) => setAnimals(r.animals || []))
      .catch((e) => setToast(e.message))
      .finally(() => setLoading(false));
    wildlifeApi
      .getStats()
      .then(setStats)
      .catch(() => {});
  }, []);
  const refreshUser = useCallback(async () => {
    if (!getToken()) return;
    try {
      const r = await wildlifeApi.me();
      setUser(r.user);
      const f = await wildlifeApi.getFavorites();
      setFavoriteIds(new Set((f.favorites || []).map((a) => a.id)));
    } catch {
      clearToken();
      setUser(null);
    }
  }, []);
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);
  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };
  const onFavorite = async (animal) => {
    if (!user) {
      openAuth("login");
      return;
    }
    try {
      if (favoriteIds.has(animal.id)) {
        await wildlifeApi.removeFavorite(animal.id);
        setFavoriteIds((prev) => {
          const n = new Set(prev);
          n.delete(animal.id);
          return n;
        });
      } else {
        await wildlifeApi.addFavorite(animal.id);
        setFavoriteIds((prev) => new Set(prev).add(animal.id));
      }
    } catch (e) {
      setToast(e.message);
    }
  };
  const logout = () => {
    clearToken();
    setUser(null);
    setFavoriteIds(new Set());
    setToast("You have signed out.");
  };
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <>
      <Header user={user} onAuth={openAuth} onLogout={logout} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              animals={animals}
              stats={stats}
              loading={loading}
              favoriteIds={favoriteIds}
              onFavorite={onFavorite}
            />
          }
        />
        <Route
          path="/explore"
          element={
            <Explore
              animals={animals}
              loading={loading}
              favoriteIds={favoriteIds}
              onFavorite={onFavorite}
            />
          }
        />

        <Route
          path="/habitats/:habitat"
          element={
            <HabitatPage
              animals={animals}
              loading={loading}
              favoriteIds={favoriteIds}
              onFavorite={onFavorite}
            />
          }
        />

        <Route
          path="/animals/:id"
          element={
            <Detail
              animals={animals}
              favoriteIds={favoriteIds}
              onFavorite={onFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <>
              <Favorites
                animals={animals}
                favoriteIds={favoriteIds}
                onFavorite={onFavorite}
                user={user}
                onAuth={openAuth}
              />
              <Footer />
            </>
          }
        />
        <Route
          path="/sightings"
          element={
            <>
              <Sightings animals={animals} user={user} onAuth={openAuth} />
              <Footer />
            </>
          }
        />
        <Route
          path="*"
          element={
            <Home
              animals={animals}
              stats={stats}
              loading={loading}
              favoriteIds={favoriteIds}
              onFavorite={onFavorite}
            />
          }
        />
      </Routes>
      {authOpen && (
        <AuthModal
          mode={authMode}
          setMode={setAuthMode}
          onClose={() => setAuthOpen(false)}
          onSuccess={(u) => {
            setUser(u);
            refreshUser();
          }}
        />
      )}
      {toast && (
        <div className="toast">
          <span /> {toast}
          <button onClick={() => setToast("")}>
            <X size={15} />
          </button>
        </div>
      )}
    </>
  );
}
