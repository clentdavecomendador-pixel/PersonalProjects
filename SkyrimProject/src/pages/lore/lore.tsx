import { useState } from "react"
import { LoreStyled } from "./lore.styled"
import { useFetch } from "../../hooks/usefetch"
import homepageMap from "../../assets/pictures/homepageMap.jpg"

type LoreCategory = "All stories" | "History" | "Factions"

type LorePage = {
    title: string
    extract: string
    missing?: string
}

type LoreResponse = {
    query?: {
        pages?: Record<string, LorePage>
    }
}

const storyTitles: Record<LoreCategory, string[]> = {
    "All stories": ["Skyrim", "Way of the Voice", "Stormcloak Rebellion", "Greybeards", "Thu'um"],
    History: ["Skyrim", "History", "Way of the Voice", "Greybeards", "Thu'um"],
    Factions: ["Stormcloaks", "Imperial Legion", "Blades", "Companions", "Dark Brotherhood"],
}

const storyLabels: Record<string, string> = {
    "Lore:Skyrim": "HISTORY",
    "Lore:History": "HISTORY",
    "Lore:Way of the Voice": "ANCIENT TRADITIONS",
    "Lore:Greybeards": "ANCIENT TRADITIONS",
    "Lore:Thu'um": "ANCIENT TRADITIONS",
    "Lore:Stormcloak Rebellion": "FACTIONS",
    "Lore:Stormcloaks": "FACTIONS",
    "Lore:Imperial Legion": "FACTIONS",
    "Lore:Blades": "FACTIONS",
    "Lore:Companions": "FACTIONS",
    "Lore:Dark Brotherhood": "FACTIONS",
}

const storyHeadlines: Record<string, string> = {
    "Lore:Skyrim": "One province. Nine holds.",
    "Lore:Way of the Voice": "The way of the Voice.",
    "Lore:Stormcloak Rebellion": "A kingdom divided.",
    "Lore:Thu'um": "The Voice of the Nords.",
}

export const Lore = () => {
    const [activeCategory, setActiveCategory] = useState<LoreCategory>("All stories")
    const [selectedStoryTitle, setSelectedStoryTitle] = useState<string | null>(null)
    const titles = storyTitles[activeCategory]
    const apiUrl = `https://en.uesp.net/w/api.php?action=query&titles=${encodeURIComponent(
        titles.map((title) => `Lore:${title}`).join("|")
    )}&prop=extracts&exintro=1&explaintext=1&exchars=220&format=json&origin=*`
    const { apiData, isLoading, error } = useFetch<LoreResponse>(apiUrl)
    const pages = Object.values(apiData?.query?.pages ?? {})
    const stories = titles
        .map((title) => pages.find((page) => page.title === `Lore:${title}` && !page.missing))
        .filter((page): page is LorePage => page !== undefined)

    const fullStoryUrl = selectedStoryTitle
        ? `https://en.uesp.net/w/api.php?action=query&titles=${encodeURIComponent(selectedStoryTitle)}&prop=extracts&explaintext=1&format=json&origin=*`
        : ""
    const {
        apiData: fullStoryData,
        isLoading: isFullStoryLoading,
        error: fullStoryError,
    } = useFetch<LoreResponse>(fullStoryUrl)
    const fullStoryPages = Object.values(fullStoryData?.query?.pages ?? {})
    const fullStory = fullStoryPages.find((page) => page.title === selectedStoryTitle && !page.missing)

    const getHeadline = (story: LorePage) =>
        storyHeadlines[story.title] ?? story.title.replace("Lore:", "")

    const getSourceUrl = (story: LorePage) =>
        `https://en.uesp.net/wiki/${story.title.replace(/ /g, "_")}`

    const getHistoryUrl = (story: LorePage) =>
        `https://en.uesp.net/w/index.php?title=${encodeURIComponent(story.title)}&action=history`

    const toggleStory = (story: LorePage) => {
        setSelectedStoryTitle((currentTitle) => currentTitle === story.title ? null : story.title)
    }

    const renderFullStory = (story: LorePage) => {
        if (selectedStoryTitle !== story.title) {
            return null
        }

        return (
            <div className="fullStory" id={`full-story-${story.title.replace(/[^a-zA-Z0-9]/g, "-")}`} aria-live="polite">
                {isFullStoryLoading && <p className="statusMessage">Loading full story...</p>}
                {fullStoryError && (
                    <p className="statusMessage errorMessage">Could not load the full story: {fullStoryError}</p>
                )}
                {!isFullStoryLoading && !fullStoryError && !fullStory && (
                    <p className="statusMessage">The full story is unavailable right now.</p>
                )}
                {fullStory && (
                    <>
                        <div className="fullStoryText">
                            {fullStory.extract.split(/\n+/).filter(Boolean).map((paragraph, index) => (
                                <p key={`${fullStory.title}-${index}`}>{paragraph}</p>
                            ))}
                        </div>
                        <p className="licenseNotice">
                            Article text from UESP: <a href={getSourceUrl(story)} target="_blank" rel="noopener noreferrer">{story.title}</a>
                            {" · "}
                            <a href={getHistoryUrl(story)} target="_blank" rel="noopener noreferrer">revision history</a>.
                            {" "}Licensed under{" "}
                            <a href="https://creativecommons.org/licenses/by-sa/2.5/" target="_blank" rel="noopener noreferrer">
                                CC BY-SA 2.5
                            </a>.
                        </p>
                        <button
                            className="closeStoryButton"
                            type="button"
                            onClick={() => setSelectedStoryTitle(null)}
                        >
                            CLOSE STORY ↑
                        </button>
                    </>
                )}
            </div>
        )
    }

    return(
        <LoreStyled>
            <section className="loreIntro">
                <p className="eyebrow">CHRONICLES OF THE NORTH</p>
                <h1>Every stone<br />has a story.</h1>
                <p className="introCopy">
                    Discover the people, powers, and ancient<br />
                    voices that shaped Skyrim.
                </p>

                <div className="categoryFilters" aria-label="Filter lore stories">
                    {(["All stories", "History", "Factions"] as LoreCategory[]).map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={activeCategory === category ? "active" : ""}
                            onClick={() => {
                                setActiveCategory(category)
                                setSelectedStoryTitle(null)
                            }}
                            aria-pressed={activeCategory === category}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </section>

            <section className="storySection" aria-label={`${activeCategory} from Skyrim lore`}>
                {isLoading && <p className="statusMessage">Loading stories from UESP...</p>}
                {error && <p className="statusMessage errorMessage">Could not load lore: {error}</p>}

                {!isLoading && !error && stories.length === 0 && (
                    <p className="statusMessage">No lore articles were found.</p>
                )}

                {stories.length > 0 && (
                    <>
                        <article className="featuredStory">
                            <img src={homepageMap} alt="Map of Skyrim's holds" />
                            <div className="featuredCopy">
                                <p className="storyMeta">{storyLabels[stories[0].title] ?? "LORE"} · UESP</p>
                                <h2>{getHeadline(stories[0])}</h2>
                                <p>{stories[0].extract}</p>
                                <button
                                    type="button"
                                    onClick={() => toggleStory(stories[0])}
                                    aria-expanded={selectedStoryTitle === stories[0].title}
                                    aria-controls={`full-story-${stories[0].title.replace(/[^a-zA-Z0-9]/g, "-")}`}
                                >
                                    {selectedStoryTitle === stories[0].title ? "CLOSE STORY" : "READ STORY"}
                                </button>
                                {renderFullStory(stories[0])}
                            </div>
                        </article>

                        <ol className="storyList">
                            {stories.slice(1).map((story, index) => (
                                <li key={story.title}>
                                    <span className="storyNumber">{String(index + 1).padStart(2, "0")}</span>
                                    <div className="storyCopy">
                                        <p className="storyMeta">{storyLabels[story.title] ?? "LORE"} · UESP</p>
                                        <h2>{getHeadline(story)}</h2>
                                        <p>{story.extract}</p>
                                        <button
                                            type="button"
                                            onClick={() => toggleStory(story)}
                                            aria-expanded={selectedStoryTitle === story.title}
                                            aria-controls={`full-story-${story.title.replace(/[^a-zA-Z0-9]/g, "-")}`}
                                        >
                                            {selectedStoryTitle === story.title ? "CLOSE STORY" : "READ STORY"}
                                        </button>
                                        {renderFullStory(story)}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </>
                )}
            </section>
        </LoreStyled>
    )
}