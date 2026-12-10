import dawnstarImage from "../assets/pictures/dawnstar.jpg"
import falkreathImage from "../assets/pictures/falkreath.jpg"
import markarthImage from "../assets/pictures/markath.jpg"
import morthalImage from "../assets/pictures/morthal.jpg"
import riftenImage from "../assets/pictures/riften.jpg"
import solitudeImage from "../assets/pictures/solitude.jpg"
import whiterunImage from "../assets/pictures/Whiterun.jpg"
import windhelmImage from "../assets/pictures/windhelm.jpg"
import winterholdImage from "../assets/pictures/winterhold.jpg"

export type City = {
    id: string
    name: string
    hold: string
    description: string
    image?: string
    x: number
    y: number
}

export const cities: City[] = [
    {
        id: "solitude",
        name: "Solitude",
        hold: "Haafingar Hold",
        description: "The imperial capital, perched high above the Sea of Ghosts.",
        image: solitudeImage,
        x: 31,
        y: 25,
    },
    {
        id: "dawnstar",
        name: "Dawnstar",
        hold: "The Pale",
        description: "A northern harbor where the cold never quite lets go.",
        image: dawnstarImage,
        x: 55,
        y: 18,
    },
    {
        id: "winterhold",
        name: "Winterhold",
        hold: "Winterhold Hold",
        description: "A weathered northern town overlooking the Sea of Ghosts.",
        image: winterholdImage,
        x: 81,
        y: 28,
    },
    {
        id: "markarth",
        name: "Markarth",
        hold: "The Reach",
        description: "An ancient city of stone built into the western mountains.",
        image: markarthImage,
        x: 9,
        y: 51,
    },
    {
        id: "morthal",
        name: "Morthal",
        hold: "Hjaalmarch",
        description: "A quiet settlement surrounded by the marshes of the north.",
        image: morthalImage,
        x: 34,
        y: 39,
    },
    {
        id: "windhelm",
        name: "Windhelm",
        hold: "Eastmarch",
        description: "An ancient stone city on Skyrim's eastern frontier.",
        image: windhelmImage,
        x: 77,
        y: 49,
    },
    {
        id: "whiterun",
        name: "Whiterun",
        hold: "Whiterun Hold",
        description: "The heart of the northern plains.",
        image: whiterunImage,
        x: 53,
        y: 58,
    },
    {
        id: "falkreath",
        name: "Falkreath",
        hold: "Falkreath Hold",
        description: "A forest town known for its old graveyard and quiet roads.",
        image: falkreathImage,
        x: 41,
        y: 79,
    },
    {
        id: "riften",
        name: "Riften",
        hold: "The Rift",
        description: "A lakeside city tucked among the golden forests of the Rift.",
        image: riftenImage,
        x: 83,
        y: 83,
    },
]
