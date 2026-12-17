import * as assert from "assert";
import { awards, certifications, languages, profile, projects, research, skillGroups, societies } from "../content/portfolio";
import { artwork } from "./node-art";

type CVInfo = {
    picture: string,
    description?: string,
    relDistance?: number;
    relSize?: number;
}

export type CVItem = {
    picture: string,
    description?: string,
    depth: number
    relDistance: number;
    relSize: number;
}

export type Tree = {
    item: CVItem,
    children: Tree[]
}

// Node artwork is personal content, not part of the original renderer.
function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[character]!);
}

const rootItem: CVItem = {
    picture: "/amir-portrait.jpeg",
    description: `<strong>${escapeHtml(profile.name)}</strong><br>${escapeHtml(profile.role)}<br>${escapeHtml(profile.location)}`,
    depth: 0, relSize: 1, relDistance: 1,
};
const tree: Tree = {item: rootItem, children: []};

function findItem(item: CVInfo): Tree {
    function walkTree(tree: Tree): Tree | undefined {
        if(tree.item === item)
            return tree;
        for(const subTree of tree.children) {
            const res = walkTree(subTree);
            if(res !== undefined)
                return res;
        }
        return undefined;
    }
    return walkTree(tree) ?? assert.fail();
}

function addItem(info: CVInfo, parent: CVInfo): CVInfo {
    const parentTree = findItem(parent);
    const item: CVItem = {
        description: info.description,
        picture: info.picture,
        depth: parentTree.item.depth + 1,
        relDistance: info.relDistance ?? parentTree.item.relDistance * 0.6,
        relSize: info.relSize ?? parentTree.item.relSize * 0.65
    };
    parentTree.children.push({item: item, children: []});
    return item;
}

export function getTree() {
    return tree;
}

addItem({
    description: `You can download my résumé <a href="${escapeHtml(profile.resume)}" target="_blank" rel="noopener" download>here</a>.`,
    picture: artwork.resume,
}, rootItem);

const education = addItem({
    description: "Education in Computer Science, with a scholarship for my one-year A-level programme.",
    picture: artwork.education,
}, rootItem);

addItem({
    description: `<strong>${escapeHtml(profile.university)}</strong><br>${escapeHtml(profile.degree)}<br>${escapeHtml(profile.years)}<p>${escapeHtml(profile.academicProgress)}</p><p>Relevant modules: ${profile.modules.map(escapeHtml).join(", ")}.</p>`,
    picture: artwork.city,
}, education);

addItem({
    description: "<strong>Collingham College</strong><br>Aug 2023 – May 2024<p>Awarded a scholarship for academic excellence for the one-year A-level programme. Subjects included Mathematics, Further Mathematics, Computer Science and Physics.</p>",
    picture: artwork.computer,
}, education);

addItem({
    description: `<strong>Languages &amp; societies</strong><p>${languages.map(escapeHtml).join(" · ")}</p><p>Societies: ${societies.map(escapeHtml).join(", ")}.</p>`,
    picture: artwork.societies,
}, education);

const researchNode = addItem({
    description: "Final-year dissertation, a weekly AI research reading group and tutoring.",
    picture: artwork.research,
}, rootItem);

const researchPictures: Record<string, string> = {
    dissertation: artwork.dissertation,
    "reading-group": artwork.readingGroup,
    tutoring: artwork.tutoring,
};

research.forEach((entry) => {
    addItem({
        picture: researchPictures[entry.id] ?? artwork.research,
        description: `<strong>${escapeHtml(entry.title)}</strong><br>${escapeHtml(entry.dates)} · ${escapeHtml(entry.subtitle)}<p>${escapeHtml(entry.description)}</p>`,
    }, researchNode);
});

const projectNode = addItem({
    description: "Recent projects in machine learning, distributed systems, compilers, backend systems, iOS and games. Explore a project for details and its repository.",
    picture: artwork.projects,
}, rootItem);

const projectPictures: Record<string, string> = {
    "neural-network": artwork.neuralNetwork,
    "key-value": artwork.networks,
    compiler: artwork.compiler,
    pharmacy: artwork.healthcare,
    crypto: artwork.ios,
    game: artwork.game,
};

projects.forEach((project) => {
    addItem({
        description: `<strong>${escapeHtml(project.title)}</strong><br>${escapeHtml(project.type)} · ${escapeHtml(project.dates)}<p>${escapeHtml(project.description)}</p>${project.tags.map(escapeHtml).join(" · ")}<p><a href="${escapeHtml(project.repository)}" target="_blank" rel="noopener noreferrer">View repository ↗</a></p>`,
        picture: projectPictures[project.id] ?? artwork.projects,
    }, projectNode);
});

const skillNode = addItem({
    description: skillGroups.map((group) => `<p><strong>${escapeHtml(group.title)}</strong><br>${group.items.map(escapeHtml).join(", ")}.</p>`).join(""),
    picture: artwork.skills,
}, rootItem);

for (const [description, picture] of [
    ["Python · NumPy · scikit-learn · FastAPI", artwork.python],
    ["Java · Spring Boot · JUnit · Mockito", artwork.java],
    ["Swift · SwiftUI · MVVM · Combine", artwork.swift],
    ["JavaScript · Node.js · Express · MongoDB", artwork.javascript],
    ["SQL · MySQL · Relational schema design", artwork.sql],
    ["Git &amp; GitHub · REST APIs · UML · Agile development", artwork.testing],
]) {
    addItem({ picture, description }, skillNode);
}

const awardNode = addItem({
    picture: artwork.award,
    description: "A hackathon prize, team leadership and machine-learning certifications.",
}, rootItem);

awards.forEach((entry) => {
    addItem({
        picture: artwork.hackathon,
        description: `<strong>${escapeHtml(entry.title)}</strong><br>${escapeHtml(entry.dates)} · ${escapeHtml(entry.subtitle)}<p>${escapeHtml(entry.description)}</p>`,
    }, awardNode);
});

addItem({
    picture: artwork.certification,
    description: `<strong>Certifications</strong>${certifications.map((entry) => `<p>${escapeHtml(entry.title)} — ${escapeHtml(entry.issuer)}, ${escapeHtml(entry.dates)}${entry.description ? `. ${escapeHtml(entry.description)}` : ""}</p>`).join("")}`,
}, awardNode);

const social = addItem({
    picture: artwork.contact,
    description: "Get in touch about internships, collaborative projects and opportunities.",
}, rootItem);

addItem({
    description: `<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`,
    picture: artwork.email,
}, social);

addItem({
    description: `<a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer">Connect with me on LinkedIn</a>`,
    picture: artwork.linkedin,
}, social);

if (profile.github) {
    addItem({
        description: `<a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`,
        picture: artwork.github,
    }, social);
}
