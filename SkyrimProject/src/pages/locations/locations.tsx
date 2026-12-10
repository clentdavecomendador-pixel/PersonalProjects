import { useState } from "react"
import { NavLink, useParams } from "react-router-dom"
import { LocationsStyled } from "./locations.styled"
import { cities } from "../../data/cities"

export const Locations = () => {
    const { cityId } = useParams()
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("All places")
    const featuredCity = cities.find((city) => city.id === cityId)
        ?? cities.find((city) => city.id === "whiterun")
        ?? cities[0]
    const searchTerm = search.trim().toLowerCase()
    const filteredCities = cities.filter((city) =>
        (category === "All places" || category === "Cities") &&
        `${city.name} ${city.hold}`.toLowerCase().includes(searchTerm)
    )
    const otherCities = filteredCities.filter((city) => city.id !== featuredCity.id)
    const showFeaturedCity = (category === "All places" || category === "Cities") &&
        `${featuredCity.name} ${featuredCity.hold}`.toLowerCase().includes(searchTerm)

    return(
        <LocationsStyled>
            <section className="locationsIntro">
                <p className="eyebrow">THE TRAVELER'S INDEX</p>
                <h1>Places that<br />stay with you.</h1>
                <p className="introCopy">From bustling cities to forgotten ruins,<br />find your corner of Skyrim.</p>

                <label className="searchBox">
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                        <circle cx="10.8" cy="10.8" r="6.3" />
                        <path d="m15.4 15.4 4.2 4.2" />
                    </svg>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search a place or hold"
                        aria-label="Search places and holds"
                    />
                </label>

                <div className="categoryFilters" aria-label="Filter locations">
                    {["All places", "Cities", "Ruins", "Wilderness"].map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={category === item ? "active" : ""}
                            onClick={() => setCategory(item)}
                            aria-pressed={category === item}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </section>

            <section className="destinationList" aria-label="Locations in Skyrim">
                <p className="eyebrow">FEATURED DESTINATION</p>
                {showFeaturedCity && (
                    <article className="featuredCity">
                        <NavLink to={`/locations/${featuredCity.id}`} className="featuredLink">
                            {featuredCity.image ? (
                                <img src={featuredCity.image} alt={`${featuredCity.name}, Skyrim`} />
                            ) : (
                                <div className="featuredPlaceholder" role="img" aria-label={`Image of ${featuredCity.name} coming soon`}>
                                    <span aria-hidden="true">◇</span>
                                    <small>IMAGE COMING SOON</small>
                                </div>
                            )}
                            <span className="featuredDetails">
                                <small>{featuredCity.hold.toUpperCase()} · CITY</small>
                                <strong>{featuredCity.name}</strong>
                                <span>Discover the city</span>
                            </span>
                        </NavLink>
                    </article>
                )}

                {otherCities.map((city) => (
                    <NavLink className="locationLink" key={city.id} to={`/locations/${city.id}`}>
                        <span className="locationHold">{city.hold.toUpperCase()} · CITY</span>
                        <span className="locationName">{city.name}</span>
                    </NavLink>
                ))}

                {filteredCities.length === 0 && (
                    <p className="emptyLocations">
                        {category === "Ruins" || category === "Wilderness"
                            ? `No ${category.toLowerCase()} are listed yet.`
                            : "No places match your search."}
                    </p>
                )}
            </section>
        </LocationsStyled>
    )
}