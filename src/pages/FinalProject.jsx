import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const REPO_URL = "https://github.com/mahnoor-k/cs180-final-project";
const LIVE_BASE = "https://mahnoor-k.github.io/cs180-final-project";

const references = [
  <>OpenStreetMap contributors. <a className="text-blue-600 hover:underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Copyright and license</a>; campus paths and building data are © OpenStreetMap contributors and used under the ODbL.</>,
  <>U.S. Geological Survey. <a className="text-blue-600 hover:underline" href="https://registry.opendata.aws/usgs-lidar/" target="_blank" rel="noopener noreferrer">3D Elevation Program (3DEP) LiDAR data</a>, Alameda County 2019–2021 collections: <a className="text-blue-600 hover:underline" href="https://s3-us-west-2.amazonaws.com/usgs-lidar-public/CA_AlamedaCo_2_2021/ept.json" target="_blank" rel="noopener noreferrer">collection 2 metadata</a> and <a className="text-blue-600 hover:underline" href="https://s3-us-west-2.amazonaws.com/usgs-lidar-public/CA_AlamedaCo_3_2021/ept.json" target="_blank" rel="noopener noreferrer">collection 3 metadata</a>.</>,
  <>U.S. Geological Survey, <a className="text-blue-600 hover:underline" href="https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer" target="_blank" rel="noopener noreferrer">National Map NAIP Plus imagery</a>; Esri, <a className="text-blue-600 hover:underline" href="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer" target="_blank" rel="noopener noreferrer">World Imagery</a>.</>,
  <>UC Berkeley campus visual references: <a className="text-blue-600 hover:underline" href="https://visit.berkeley.edu/campus-visits/general-tour" target="_blank" rel="noopener noreferrer">visitor photo tour</a>, <a className="text-blue-600 hover:underline" href="https://eventservices.berkeley.edu/venues/outdoor-venues/" target="_blank" rel="noopener noreferrer">outdoor venue photographs</a>, and <a className="text-blue-600 hover:underline" href="https://cdss.berkeley.edu/news/welcoming-events-held-uc-berkeley-students-and-community-gateway" target="_blank" rel="noopener noreferrer">Gateway opening photographs</a>.</>,
  <>UC Berkeley Facilities Services. <a className="text-blue-600 hover:underline" href="https://facilities.berkeley.edu/operating-units/fs-information-technology/gis-mapping-and-drawing/building-floor-plans" target="_blank" rel="noopener noreferrer">Building floor plans</a>.</>,
  <>UC Berkeley <a className="text-blue-600 hover:underline" href="https://classes.berkeley.edu/" target="_blank" rel="noopener noreferrer">Class Schedule</a> and Registrar&apos;s <a className="text-blue-600 hover:underline" href="https://registrar.berkeley.edu/calendars/academic-calendar" target="_blank" rel="noopener noreferrer">Academic Calendar</a>.</>,
  <>National Cooperative Highway Research Program. <a className="text-blue-600 hover:underline" href="https://escholarship.org/content/qt11q5p33w/qt11q5p33w.pdf" target="_blank" rel="noopener noreferrer">Report 797, Appendix A, Figure A-8</a>.</>,
  <>Open-Meteo. <a className="text-blue-600 hover:underline" href="https://open-meteo.com/en/docs" target="_blank" rel="noopener noreferrer">Forecast API documentation</a>.</>,
  <>NOAA. <a className="text-blue-600 hover:underline" href="https://www.nesdis.noaa.gov/our-satellites/currently-flying/geostationary-satellites" target="_blank" rel="noopener noreferrer">GOES satellite information</a> and <a className="text-blue-600 hover:underline" href="https://registry.opendata.aws/noaa-goes/" target="_blank" rel="noopener noreferrer">GOES open data on AWS</a>.</>,
  <>ASCII Magic. <a className="text-blue-600 hover:underline" href="https://www.ascii-magic.com/ascii#library" target="_blank" rel="noopener noreferrer">ASCII art library</a>.</>,
  <>Zhang, H. <a className="text-blue-600 hover:underline" href="https://haoquanzhang.github.io/pixelbench/" target="_blank" rel="noopener noreferrer">PixelBench</a>.</>,
  <>UC Berkeley. <a className="text-blue-600 hover:underline" href="https://www.berkeley.edu/map/" target="_blank" rel="noopener noreferrer">Official campus map</a>.</>
];

const sectionHeadingClass =
  "text-[clamp(1.75rem,2.5vw,3rem)] font-light tracking-[-0.04em] leading-[1.1] text-slate-900 mb-6 pb-3 border-b border-slate-200";
const subHeadingClass =
  "text-[clamp(1.25rem,1.8vw,1.75rem)] font-light tracking-[-0.03em] leading-[1.2] text-slate-900 mb-3 mt-8";
const bodyClass =
  "text-[clamp(0.95rem,1.2vw,1.1rem)] font-light leading-[1.65] text-slate-600";

const FinalProject = () => (
  <main className="relative min-h-screen bg-[#f8f8f8] text-slate-800">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-light text-slate-600 hover:text-blue-600 transition-colors mb-10">
        <ArrowLeft size={16} /> Back to Computer Vision projects
      </Link>

      <article className="max-w-5xl">
        <header className="mb-10 pb-6 border-b border-slate-200">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-blue-600 mb-4">Final Project</p>
          <h1 className="mt-2 text-[clamp(2.25rem,4vw,4.5rem)] font-light leading-[1.0] tracking-[-0.05em] text-slate-800">
            Berkeley in ASCII
          </h1>
          <p className="mt-4 text-slate-600 font-light text-lg max-w-3xl">
            An interactive UC Berkeley campus walkthrough and Wheeler Hall interior rendered in colored ASCII characters, with schedule-driven crowds, GOES-18 weather estimation, and a Professor Pokédex.
          </p>
          <p className="mt-3 text-sm font-light text-slate-500">
            Authors: Mahnoor Khan, Kerry Pan, Devansh Ojha, and Raghav Nautiyal
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`${LIVE_BASE}/ascii/browser/dist/index.html`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-blue-700">
              Play Walkthrough <ExternalLink size={13} />
            </a>
            <a href={`${LIVE_BASE}/ascii/browser/dist/classrooms.html`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700">
              Wheeler Hall Cutaway <ExternalLink size={13} />
            </a>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700">
              GitHub Repo <ExternalLink size={13} />
            </a>
            <a href={LIVE_BASE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700">
              Original Site <ExternalLink size={13} />
            </a>
          </div>
        </header>

        <div className="space-y-12">
          <section className="py-2">
            <h2 className={sectionHeadingClass}>1. Introduction</h2>
            <figure className="w-full max-w-4xl mx-auto bg-white p-3 rounded-lg border border-slate-200 mb-6">
              <img src="/cvproj/final-project/campus-tour-hd.webp" alt="Animated campus tour through Berkeley in ASCII" className="w-full rounded" />
              <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                Figure 1. Campus tour opening through Sproul Plaza and surrounding landmarks.
              </figcaption>
            </figure>
            <div className={`space-y-4 ${bodyClass}`}>
              <p>
                <strong className="font-medium text-slate-800">Berkeley in ASCII</strong> lets you walk around UC Berkeley in your browser. Everything from Sather Gate to the people walking past it is drawn with colored text characters. You can find real classrooms, watch campus get busier between classes and quieter when it rains, and talk to professors to add them to your Pokédex. So basically, it&apos;s Berkeley, except you can walk uphill without getting tired and talk to a professor without rehearsing your question first.
              </p>
              <p>
                To run it locally, clone the repository and follow the{" "}
                <a href={`${REPO_URL}#readme`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">README setup instructions</a>.
                {" "}A standalone Windows build is also available for offline play.
              </p>
            </div>
          </section>

          <section className="py-2">
            <h2 className={sectionHeadingClass}>2. Inspiration &amp; Approach</h2>
            <div className={`space-y-4 ${bodyClass}`}>
              <p>
                What we like about ASCII art is how much detail a small set of characters can capture.{" "}
                <a href="https://www.ascii-magic.com/ascii#library" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">ASCII Magic</a>{" "}
                showed us how expressive those characters can be in motion, and{" "}
                <a href="https://haoquanzhang.github.io/pixelbench/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">PixelBench</a>{" "}
                got us thinking about how a grid with just a few colors can still form a recognizable image. We wanted to see what it would be like to step inside an ASCII scene and keep walking.
              </p>
              <p>
                We combined OpenStreetMap paths and building footprints with USGS LiDAR elevation data and aerial and street-level photographs to reconstruct the outdoor campus. We requested{" "}
                <a href="https://facilities.berkeley.edu/operating-units/fs-information-technology/gis-mapping-and-drawing/building-floor-plans" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">CAD floor plans from UC Berkeley Facilities Services</a>{" "}
                to lay out rooms, hallways, and stairs in popular campus buildings. Berkeley class schedules and the academic calendar drive changes in foot traffic, while the crowd model also uses a published pedestrian-traffic curve. GOES-18 satellite imagery helps estimate cloud cover. Outdoors we precomputed ASCII views for three camera directions; indoors we render live with a light Gaussian blur before matching image patches to characters so doorways and wall edges stay readable.
              </p>
            </div>

            <h3 className={subHeadingClass}>Data Sources &amp; Quality</h3>
            <ul className={`ml-6 list-disc space-y-2 ${bodyClass}`}>
              <li><strong className="font-medium text-slate-800">Geospatial &amp; visual survey:</strong> OpenStreetMap (paths and footprints), USGS LiDAR (terrain and building heights), NAIP aerial imagery, and Berkeley campus photographs; street-lamp and doorway alignment required manual verification.</li>
              <li><strong className="font-medium text-slate-800">Architectural interiors:</strong> 54 CAD drawing sheets from UC Berkeley Facilities Services; some doorways and basement links remain ambiguous or unmapped.</li>
              <li><strong className="font-medium text-slate-800">Schedules &amp; weather:</strong> Fall 2026 Berkeley course schedules and academic calendar, NCHRP Report 797 pedestrian curves, Open-Meteo hourly weather and weak labels, and GOES-18 infrared satellite crops; enrollment counts are partial.</li>
            </ul>

            <h3 className={subHeadingClass}>Positioning Against Existing Work</h3>
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-sm font-light text-slate-600">
                <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="border-b border-slate-200 px-4 py-3">Existing Work / Reference</th>
                    <th className="border-b border-slate-200 px-4 py-3">What It Provides</th>
                    <th className="border-b border-slate-200 px-4 py-3">How Berkeley in ASCII Differs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-b border-slate-200 px-4 py-3 font-mono text-xs text-slate-800">PixelBench / ASCII Magic</td>
                    <td className="border-b border-slate-200 px-4 py-3">Image-to-character stylization &amp; perceptual glyph inspiration</td>
                    <td className="border-b border-slate-200 px-4 py-3">Extends character rendering into a multi-view, walkable outdoor campus + indoor interiors</td>
                  </tr>
                  <tr>
                    <td className="border-b border-slate-200 px-4 py-3 font-mono text-xs text-slate-800">Campus Maps &amp; CAD PDFs</td>
                    <td className="border-b border-slate-200 px-4 py-3">Static 2D footprints and disconnected building floor sheets</td>
                    <td className="border-b border-slate-200 px-4 py-3">Unifies outdoor routes and multi-floor indoor navigation graphs in one world</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-xs text-slate-800">Weather &amp; pedestrian-traffic data</td>
                    <td className="px-4 py-3">Tabular forecasts or historical pedestrian curves</td>
                    <td className="px-4 py-3">Drives live sky appearance and schedule-based A* crowds inside the scene</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className={subHeadingClass}>Design Iterations &amp; How We Judged Success</h3>
            <ul className={`ml-6 list-disc space-y-2 ${bodyClass}`}>
              <li><strong className="font-medium text-slate-800">Outdoor rendering:</strong> Rendering ASCII from a freely moving camera slowed down the browser, so we precomputed three viewing directions to keep movement smooth.</li>
              <li><strong className="font-medium text-slate-800">Indoor rendering:</strong> Downsampling directly made thin edges look jagged or disappear, so we added a light Gaussian blur before matching image patches to characters.</li>
              <li><strong className="font-medium text-slate-800">Landmarks:</strong> We compared the ASCII scenes with campus photos to see whether familiar buildings and landmarks were still recognizable.</li>
              <li><strong className="font-medium text-slate-800">Navigation:</strong> We checked routes from outdoor paths into buildings and made sure doors and hallways were easy to see.</li>
              <li><strong className="font-medium text-slate-800">Weather:</strong> We evaluated the model on satellite images from after the training period and only used estimates that met our confidence threshold.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className={sectionHeadingClass}>3. Reconstructing the Outdoor Campus &amp; Rendering 3D in ASCII</h2>

            <h3 className={subHeadingClass}>Fusing Geospatial Data into Campus Geometry</h3>
            <p className={`mb-6 ${bodyClass}`}>
              We built the outdoor campus by combining OpenStreetMap building footprints and paths, USGS LiDAR elevation data, and aerial and street-level photos. OpenStreetMap gave us the layout of buildings and paths, while LiDAR gave us the slope of the terrain and the height of the buildings. Photos helped us place trees and entrances and fill in architectural details. Together, these sources gave us a 3D campus with sloped terrain, building volumes, vegetation, and walkable paths.
            </p>
            <figure className="w-full max-w-4xl mx-auto bg-white p-3 rounded-lg border border-slate-200">
              <img src="/cvproj/final-project/lidar-reconstruction-hd.webp" alt="Animation of the LiDAR point cloud and reconstructed campus geometry" className="w-full rounded" loading="lazy" />
              <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                Figure 2. LiDAR elevation and campus volume reconstruction. Compare the point-cloud height layers with the terrain and building volumes they produce.
              </figcaption>
            </figure>

            <h3 className={subHeadingClass}>Turning 3D Geometry into Colored Characters</h3>
            <p className={`mb-6 ${bodyClass}`}>
              We use an orthographic camera to project the 3D scene onto a 2D grid. When several surfaces land in the same cell, a depth test keeps the one closest to the camera, so a tree in front of a building can hide part of the wall behind it. The material of the visible surface helps determine which character to draw, and its lighting determines the color.
            </p>
            <figure className="w-full max-w-4xl mx-auto bg-white p-3 rounded-lg border border-slate-200">
              <img src="/cvproj/final-project/rendering-3d-as-ascii-hd.webp" alt="Orthographic views of Berkeley transitioning from campus geometry to colored ASCII" className="w-full rounded" loading="lazy" />
              <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                Figure 3. From reconstructed 3D geometry to colored ASCII. Watch depth and surface lighting resolve into denser, color-coded glyphs.
              </figcaption>
            </figure>
          </section>

          <section className="py-2">
            <h2 className={sectionHeadingClass}>4. Going Inside: CAD Layouts &amp; Readable ASCII Interiors</h2>

            <h3 className={subHeadingClass}>Building Indoor Navigation from CAD Sheets</h3>
            <p className={`mb-6 ${bodyClass}`}>
              We sourced 54 CAD floor-plan sheets covering six campus buildings from UC Berkeley Facilities Services and used them to create reusable interior layouts of hallways, rooms, doorways, stairs, and elevators. From this geometry, we built a navigation graph in which spaces are connected by mapped doorways and floor transitions. Outdoor paths link to key building entrances, allowing routes to continue from campus paths to indoor destinations.
            </p>
            <figure className="w-full max-w-4xl mx-auto bg-white p-3 rounded-lg border border-slate-200">
              <img src="/cvproj/final-project/wheeler-hall-hd.webp" alt="Animated walkthrough of the reconstructed Wheeler Hall interior" className="w-full rounded" loading="lazy" />
              <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                Figure 4. Wheeler Hall interior walkthrough. Follow the door and stair connections as the view moves from the entrance through the interior.
              </figcaption>
            </figure>

            <h3 className={subHeadingClass}>Making Interiors Readable in ASCII</h3>
            <p className={bodyClass}>
              To create readable ASCII interiors, we apply a Gaussian prefilter before downsampling to reduce aliasing. We compare each image patch&apos;s brightness pattern with character glyphs and select a symbol that best represents it. Berkeley blue and gold accents preserve the campus identity, while local contrast helps keep walls, entrances, and corridors distinct — applying CS 180 concepts including filtering, sampling, contrast adjustment, and template matching.
            </p>
          </section>

          <section className="py-2">
            <h2 className={sectionHeadingClass}>5. Daily Rhythm &amp; Satellite Weather</h2>

            <h3 className={subHeadingClass}>Simulating Schedule-Driven Campus Crowds</h3>
            <p className={`mb-6 ${bodyClass}`}>
              We turn Berkeley course schedules into simulated foot traffic across campus, modeling arrivals before lectures (accounting for Berkeley Time) and departures afterward. A* grid pathfinding routes ASCII pedestrians between gates, buildings, and central hubs, while a baseline pedestrian-traffic curve fills the gaps between scheduled events and academic-calendar rules adjust density for instructional days, RRR week, finals, and breaks.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <figure className="bg-white p-3 rounded-lg border border-slate-200">
                <img src="/cvproj/final-project/crowds-a-hd.webp" alt="Daytime pedestrian activity around Sather Gate" className="w-full rounded" loading="lazy" />
                <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                  Figure 5a. Busy daytime Sather Gate (12:00–12:10 p.m. Berkeley time) — peak class-change traffic.
                </figcaption>
              </figure>
              <figure className="bg-white p-3 rounded-lg border border-slate-200">
                <img src="/cvproj/final-project/crowds-b-hd.webp" alt="Quiet nighttime view of Sather Gate" className="w-full rounded" loading="lazy" />
                <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                  Figure 5b. Quiet nighttime Sather Gate (12:00–12:10 a.m. Berkeley time).
                </figcaption>
              </figure>
            </div>

            <h3 className={subHeadingClass}>Connecting GOES-18 Satellite Imagery to Scene Weather</h3>
            <p className={`mb-6 ${bodyClass}`}>
              We crop GOES-18 infrared snapshots around Berkeley and pass them through a lightweight CNN to estimate cloud cover and a broad weather class. Open-Meteo supplies hourly weather data for the weather panel and training labels. Comparing recent scans also estimates regional cloud movement, and the scene responds with clouds, rain, fog, lightning, wind, and changing daylight.
            </p>
            <figure className="w-full max-w-4xl mx-auto bg-white p-3 rounded-lg border border-slate-200">
              <img src="/cvproj/final-project/satellite-cloudiness-hd.webp" alt="Animated GOES-18 infrared imagery and its transformation into a Berkeley cloud-cover estimate" className="w-full rounded" loading="lazy" />
              <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                Figure 6. GOES-18 weather estimation pipeline. Follow the infrared cloud crop through to the model&apos;s Berkeley-area cloud estimate.
              </figcaption>
            </figure>
          </section>

          <section className="py-2">
            <h2 className={sectionHeadingClass}>6. Giving Exploration a Purpose</h2>
            <p className={`mb-6 ${bodyClass}`}>
              To give players a reason to explore beyond reaching their destination, we added a Pokémon-inspired Professor Pokédex with pixel-art avatars for twelve faculty members. Approaching an avatar and pressing E opens brief facts drawn from publicly available information with source links; finishing the conversation unlocks a collectible research card saved locally in the browser.
            </p>
            <figure className="w-full max-w-4xl mx-auto bg-white p-3 rounded-lg border border-slate-200">
              <img src="/cvproj/final-project/professor-pokedex.webp" alt="A conversation with a faculty avatar followed by a Pokédex unlock" className="w-full rounded" loading="lazy" />
              <figcaption className="mt-2 text-center text-xs text-slate-500 italic">
                Figure 7. Professor avatar and Pokédex unlock.
              </figcaption>
            </figure>
          </section>

          <section className="py-2">
            <h2 className={sectionHeadingClass}>7. Results, Lessons Learned &amp; Limitations</h2>
            <div className={`space-y-4 ${bodyClass}`}>
              <p>
                Comparing our renderings with Berkeley campus photographs and walking familiar routes helped us assess whether landmarks looked recognizable and paths felt connected. These were informal engineering checks rather than a formal user study. We learned that recognizable buildings are not enough on their own: entrances and connected routes matter just as much, and detailed ASCII characters have to be balanced against readability.
              </p>
              <p>
                Some CAD connections and entrances are ambiguous, and architectural details are approximations. The outdoor renderer is limited to three fixed camera headings. Crowd levels are estimates based on incomplete enrollment information, and the weather model is preliminary because its dataset is small and its labels are weak. Future work could field-verify entrances and routes, evaluate navigation with users, expand weather testing, and support more flexible camera movement.
              </p>
            </div>
          </section>

          <section className="py-2">
            <h2 className={sectionHeadingClass}>8. References &amp; Data Sources</h2>
            <p className={`mb-4 ${bodyClass}`}>
              External datasets, background work, and visual sources used in the project. Faculty-specific sources are linked on their individual Professor Pokédex cards.
            </p>
            <ol className={`ml-6 list-decimal space-y-2 text-sm font-light leading-relaxed text-slate-600`}>
              {references.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </div>
  </main>
);

export default FinalProject;
