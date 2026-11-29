import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const collectionName = 'lectures';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure this path matches your folder structure in Docker
const filePath = path.join(__dirname, 'resources', 'iib24.txt');

export default async function fillLectures(client) {
    try {
        const db = client.db('lectures'); // Use the 'lectures' database

        // 1. Read the file synchronously so we don't have stream-timing issues
        const data = fs.readFileSync(filePath, 'utf8');
        const lines = data.split(/\r?\n/);

        const lecturesToAdd = [];
        let currentEvent = null;
        let insertedCount = 1;

        // 2. Parse the lines manually
        for (let line of lines) {
            line = line.trim();
            if (line === 'BEGIN:VEVENT') {
                currentEvent = {};
                continue;
            }

            if (currentEvent) {
                if (line === 'END:VEVENT') {
                    // Process the completed event
                    const name = getBetterSubjectName(currentEvent['SUMMARY'] || '');

                    lecturesToAdd.push({
                        id: insertedCount++,
                        lectureName: name, // Match your schema
                        description: currentEvent['DESCRIPTION'] || 'Vorlesung',
                        lecturer: getProfessor(name), // Match your schema
                        date: parseIcsDate(currentEvent['DTSTART']),
                        room: currentEvent['LOCATION'] || 'unknown',
                        start: true,
                        online: false,
                        information: ''
                    });
                    currentEvent = null;
                } else {
                    // Split only on the first colon to get Key:Value
                    const [key, ...valParts] = line.split(':');
                    if (key && valParts.length > 0) {
                        currentEvent[key] = valParts.join(':');
                    }
                }
            }
        }

        // 3. Insert into MongoDB
        if (lecturesToAdd.length > 0) {
            await db.collection(collectionName).insertMany(lecturesToAdd);
            console.log(`Successfully seeded ${lecturesToAdd.length} lectures.`);
        } else {
            console.log('No lectures found in iib24.txt to insert.');
        }

    } catch (error) {
        console.error('Error in fillLectures:', error);
        throw error; // Re-throw so app.js knows it failed
    }
}

/**
 * Helper to parse the weird ICS date format: 20260316T070000Z
 */
function parseIcsDate(icsDate) {
    if (!icsDate) return Date.now();
    const year = icsDate.substring(0, 4);
    const month = parseInt(icsDate.substring(4, 6)) - 1;
    const day = icsDate.substring(6, 8);
    const hour = icsDate.substring(9, 11);
    const min = icsDate.substring(11, 13);
    const sec = icsDate.substring(13, 15);
    return new Date(Date.UTC(year, month, day, hour, min, sec)).getTime();
}

function getBetterSubjectName(summary) {
    if (summary.includes("Entw.von MM")) return "Multimedia Anwendungen";
    if (summary.includes("Computerarch")) return "Computerarchitektur";
    if (summary.includes("WEB-Engineering")) return "Web Engineering 2";
    if (summary.includes("ERP Integration")) return "ERP Integration";
    if (summary.includes("Computernetzwerke")) return "Computernetzwerke 2";
    if (summary.includes("Programming on the Edge")) return "Programming on the Edge";
    if (summary.includes("Softw.Eng. 2")) return "Software Engineering 2";
    if (summary.includes("Fachübergr.Komp")) return "Fachübergreifende Kompetenz";
    if (summary.includes("Computergrafik")) return "Computergrafik";
    return summary; // Return original if no match
}

function getProfessor(lecture) {
    if (lecture.includes("Multimedia")) return "Westermann";
    if (lecture.includes("Web Engineering")) return "Prof. Ruhland";
    if (lecture.includes("Computernetzwerke")) return "Bartusiak";
    if (lecture.includes("Software Engineering")) return "Prof. Laengrich";
    if (lecture.includes("ERP Integration")) return "Küchler";
    if (lecture.includes("Computerarchitektur")) return "Bartusiak";
    if (lecture.includes("Programming on the Edge")) return "Prof. Ruhland";
    if (lecture.includes("Fachübergreifende Kompetenz")) return "Unknown lecturer";
    if (lecture.includes("Computergrafik")) return "Hilgner";
    return "TBD";
}
