import { NavLink } from "react-router-dom"
import { useState } from "react"
import { MapStyled } from "./map.styled"
import homepageMap from "../../assets/pictures/homepageMap.jpg"
import { cities } from "../../data/cities"

export const Map = () => {
    const [selectedCityId, setSelectedCityId] = useState("whiterun")
    const [search, setSearch] = useState("")
    const [zoom, setZoom] = useState(1)
    const selectedCity = cities.find((city) => city.id === selectedCityId) ?? cities[0]
    const visibleCities = cities.filter((city) =>
        `${city.name} ${city.hold}`.toLowerCase().includes(search.trim().toLowerCase())
    )

    return(
        <MapStyled>
            <section className="intro">
                <p className="eyebrow">THE ATLAS</p>
                <h1>The world of Skyrim</h1>
                <p className="subtitle">All 9 cities. One province to discover.</p>
            </section>

            <section className="atlas" aria-label="Skyrim city map">
                <label className="searchBox">
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                        <circle cx="10.8" cy="10.8" r="6.3" />
                        <path d="m15.4 15.4 4.2 4.2" />
                    </svg>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search locations..."
                        aria-label="Search cities and holds"
                    />
                </label>

                <div className="mapViewport">
                    <div className="mapLayer" style={{ transform: `scale(${zoom})` }}>
                        <img className="mapImage" src={homepageMap} alt="Illustrated map of Skyrim" />
                        {visibleCities.map((city) => (
                            <button
                                key={city.id}
                                type="button"
                                className={`cityMarker${selectedCity.id === city.id ? " selected" : ""}`}
                                style={{ left: `${city.x}%`, top: `${city.y}%` }}
                                onClick={() => setSelectedCityId(city.id)}
                                aria-pressed={selectedCity.id === city.id}
                            >
                                <span className="markerDot" aria-hidden="true" />
                                {city.name}
                            </button>
                        ))}
                    </div>
                    {visibleCities.length === 0 && (
                        <p className="emptySearch">No cities match your search.</p>
                    )}
                    <div className="zoomControls" aria-label="Map zoom controls">
                        <button
                            type="button"
                            onClick={() => setZoom((current) => Math.min(1.5, Number((current + 0.1).toFixed(1))))}
                            disabled={zoom >= 1.5}
                            aria-label="Zoom in"
                        >
                            +
                        </button>
                        <button
                            type="button"
                            onClick={() => setZoom((current) => Math.max(1, Number((current - 0.1).toFixed(1))))}
                            disabled={zoom <= 1}
                            aria-label="Zoom out"
                        >
                            −
                        </button>
                    </div>
                </div>

                <article className="cityCard" aria-live="polite">
                    {selectedCity.image ? (
                        <img className="cityImage" src={selectedCity.image} alt={`${selectedCity.name}, Skyrim`} />
                    ) : (
                        <div className="imagePlaceholder" aria-label={`Photo of ${selectedCity.name} coming soon`}>
                            <span aria-hidden="true">◇</span>
                            <small>IMAGE COMING SOON</small>
                        </div>
                    )}
                    <div className="cityInfo">
                        <p className="cityHold">CITY · {selectedCity.hold.toUpperCase()}</p>
                        <h2>{selectedCity.name}</h2>
                        <p className="cityDescription">{selectedCity.description}</p>
                    </div>
                    <NavLink className="viewMore" to={`/locations/${selectedCity.id}`}>VIEW LOCATION</NavLink>
                </article>
                <p className="mapCredit">Map image: Bethesda / UESP</p>
            </section>
        </MapStyled>
    )
}
