import styled from "styled-components";
import { Reset } from "../../../styles/reset";

export const ProjectsStyled = styled.section`
    ${Reset}
    box-sizing: border-box;
    width: 100%;
    padding: 1.5rem 4rem 2rem;
    background: #080808;
    font-family: "Inter", sans-serif;

    .intro {
        .eyebrow {
            margin: 0 0 1rem;
            color: #d6a84f;
            font-size: 0.7rem;
        }

        h1 {
            margin: 0 0 0.65rem;
            color: #ffffff;
            font-size: clamp(2rem, 4vw, 3rem);
            line-height: 1.15;
        }

        .summary {
            margin: 0;
            color: #b3b3b3;
            font-size: 0.9rem;
            line-height: 1.6;
        }
    }

    .divider {
        height: 0;
        margin: 2rem 0 1rem;
        border: 0;
        border-top: 1px solid #29251c;
        background: transparent;
    }

    .project-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1rem;
    }

    .filters {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;

        button {
            min-height: 2.5rem;
            padding: 0.55rem 1rem;
            border: 1px solid #d6a84f;
            border-radius: 2rem;
            background: transparent;
            color: #d6a84f;
            cursor: pointer;
            font: inherit;
            font-size: 0.75rem;
            transition: background-color 0.2s ease, color 0.2s ease;

            &:hover,
            &.active {
                background: #e8b955;
                color: #111111;
            }

            &:focus-visible {
                outline: 2px solid #ffffff;
                outline-offset: 3px;
            }
        }
    }

    .project-count {
        flex-shrink: 0;
        margin: 0;
        color: #b3b3b3;
        font-size: 0.65rem;
    }

    .project-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.9rem;
    }

    .project-status {
        grid-column: 1 / -1;
        margin: 0.5rem 0;
        color: #b3b3b3;
        font-size: 0.9rem;
    }

    .project-card {
        min-width: 0;
        overflow: hidden;
        border: 1px solid #302c23;
        border-radius: 0.65rem;
        background: #14130f;
        transition: border-color 0.2s ease, transform 0.2s ease;

        &:hover {
            transform: translateY(-2px);
            border-color: #8d6c31;
        }
    }

    .project-preview {
        position: relative;
        height: clamp(7rem, 10vw, 8.5rem);
        overflow: hidden;
        background-color: #20232b;

        img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        &::before,
        &::after {
            position: absolute;
            content: "";
            pointer-events: none;
        }

        &::before {
            inset: 0;
            opacity: 0.9;
        }

        &::after {
            width: 45%;
            height: 150%;
            top: -25%;
            right: 12%;
            transform: rotate(28deg);
            background: linear-gradient(90deg, transparent, rgb(255 255 255 / 12%), transparent);
        }
    }

    .project-preview--cinema {
        background:
            radial-gradient(ellipse at 70% 95%, #ac3d47 0, transparent 38%),
            linear-gradient(115deg, #090a10, #30202d 55%, #100d13);

        &::before {
            background: repeating-linear-gradient(
                0deg,
                transparent 0 1.25rem,
                rgb(0 0 0 / 20%) 1.25rem 1.45rem
            );
        }
    }

    .project-preview--weather {
        background:
            radial-gradient(ellipse at 75% 15%, #b8d5e6 0, transparent 26%),
            linear-gradient(155deg, #2d7496, #18354d 62%, #101a28);

        &::before {
            background: radial-gradient(ellipse at 35% 110%, #d89d52 0, transparent 42%);
        }
    }

    .project-preview--tasks {
        background:
            linear-gradient(135deg, transparent 58%, rgb(31 101 137 / 70%) 58% 61%, transparent 61%),
            linear-gradient(120deg, #101522, #17384c 58%, #0a1119);

        &::before {
            background: radial-gradient(ellipse at 80% 10%, rgb(71 174 211 / 70%), transparent 30%);
        }
    }

    .project-preview--colors {
        background:
            radial-gradient(ellipse at 15% 80%, #ee7b5c 0, transparent 30%),
            radial-gradient(ellipse at 85% 20%, #8d6de0 0, transparent 32%),
            linear-gradient(120deg, #193e57, #31304e 52%, #321b34);

        &::before {
            background: linear-gradient(90deg, transparent 25%, rgb(255 255 255 / 10%) 25% 27%, transparent 27% 55%, rgb(255 255 255 / 10%) 55% 57%, transparent 57%);
        }
    }

    .preview-link {
        position: absolute;
        z-index: 1;
        top: 0.5rem;
        right: 0.5rem;
        display: grid;
        width: 2rem;
        height: 2rem;
        place-items: center;
        border: 1px solid rgb(255 255 255 / 20%);
        border-radius: 0.45rem;
        background: rgb(8 8 8 / 78%);
        color: #ffffff;
        font-size: 1.15rem;
        text-decoration: none;

        &:hover {
            background: #d6a84f;
            color: #111111;
        }

        &:focus-visible {
            outline: 2px solid #ffffff;
            outline-offset: 2px;
        }
    }

    .project-content {
        padding: 0.85rem 0.9rem 0.95rem;

        h2 {
            margin: 0 0 0.35rem;
            color: #ffffff;
            font-size: 1rem;
        }

        .description {
            min-height: 1.5rem;
            margin: 0;
            color: #b3b3b3;
            font-size: 0.78rem;
            line-height: 1.45;
        }
    }

    .project-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-top: 0.8rem;
    }

    .technologies {
        display: flex;
        flex-wrap: wrap;
        gap: 0.3rem 0.45rem;
        margin: 0;
        padding: 0;
        list-style: none;

        li {
            color: #d6a84f;
            font-size: 0.62rem;
            white-space: nowrap;
        }

        li + li::before {
            content: "·";
            margin-right: 0.45rem;
        }
    }

    .project-link {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        gap: 0.25rem;
        color: #e8b955;
        font-size: 0.68rem;
        text-decoration: none;

        &:hover {
            color: #ffffff;
        }

        &:focus-visible {
            outline: 2px solid #ffffff;
            outline-offset: 3px;
        }
    }

    .closing {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        margin-top: 1.65rem;
        padding-top: 1.25rem;
        border-top: 1px solid #29251c;

        h2 {
            margin: 0 0 0.35rem;
            color: #ffffff;
            font-size: 1.2rem;
        }

        p {
            margin: 0;
            color: #b3b3b3;
            font-size: 0.8rem;
        }

        a {
            display: inline-flex;
            min-height: 2.5rem;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            padding: 0.55rem 1.3rem;
            border-radius: 2rem;
            background: #e8b955;
            color: #111111;
            font-size: 0.75rem;
            font-weight: 600;
            text-decoration: none;
            transition: background-color 0.2s ease, transform 0.2s ease;

            &:hover {
                transform: translateY(-1px);
                background: #f0c674;
            }

            &:focus-visible {
                outline: 2px solid #ffffff;
                outline-offset: 3px;
            }
        }
    }

    @media (max-width: 900px) {
        padding-inline: 2.5rem;
    }

    @media (max-width: 640px) {
        padding: 1.25rem 1.25rem 1.5rem;

        .project-grid {
            grid-template-columns: 1fr;
        }

        .project-preview {
            height: 9rem;
        }

        .closing {
            align-items: flex-start;
            flex-direction: column;
        }
    }

    @media (max-width: 380px) {
        padding-inline: 1rem;

        .project-toolbar {
            align-items: flex-start;
            flex-direction: column;
        }
    }
`;
