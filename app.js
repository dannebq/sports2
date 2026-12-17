// Biathlon World Cup Schedule 2026/2027 (källa: SVT:s sändningsschema)
const biathlonSchedule = [
    {
        dates: "26–29 november 2026",
        location: "Kontiolax, Finland",
        events: [
            {
                date: "26 november",
                races: [
                    { name: "Distans, herrar", tv: "16:00-18:00" }
                ]
            },
            {
                date: "27 november",
                races: [
                    { name: "Distans, damer", tv: "16:00-18:00" }
                ]
            },
            {
                date: "28 november",
                races: [
                    { name: "Singelmixedstafett", tv: "13:10-13:55" },
                    { name: "Mixedstafett", tv: "15:15-16:25" }
                ]
            },
            {
                date: "29 november",
                races: [
                    { name: "Sprint, herrar", tv: "13:00-14:20" },
                    { name: "Sprint, damer", tv: "16:15-17:30" }
                ]
            }
        ]
    },
    {
        dates: "4–6 december 2026",
        location: "Hochfilzen, Österrike",
        events: [
            {
                date: "4 december",
                races: [
                    { name: "Sprint, damer", tv: "11:15-12:50" },
                    { name: "Sprint, herrar", tv: "14:05-15:45" }
                ]
            },
            {
                date: "5 december",
                races: [
                    { name: "Jaktstart, damer", tv: "12:15-13:00" },
                    { name: "Jaktstart, herrar", tv: "14:30-15:15" }
                ]
            },
            {
                date: "6 december",
                races: [
                    { name: "Stafett, damer", tv: "11:30-12:45" },
                    { name: "Stafett, herrar", tv: "14:15-15:35" }
                ]
            }
        ]
    },
    {
        dates: "10–13 december 2026",
        location: "Annecy-Le Grand-Bornand, Frankrike",
        events: [
            {
                date: "10 december",
                races: [
                    { name: "Sprint, damer", tv: "14:05-15:45" }
                ]
            },
            {
                date: "11 december",
                races: [
                    { name: "Sprint, herrar", tv: "14:05-16:40" }
                ]
            },
            {
                date: "12 december",
                races: [
                    { name: "Jaktstart, damer", tv: "12:15-13:00" },
                    { name: "Jaktstart, herrar", tv: "14:45-15:30" }
                ]
            },
            {
                date: "13 december",
                races: [
                    { name: "Masstart, damer", tv: "12:15-13:00" },
                    { name: "Masstart, herrar", tv: "14:45-15:30" }
                ]
            }
        ]
    },
    {
        dates: "2–3 januari 2027",
        location: "Pokljuka, Slovenien",
        events: [
            {
                date: "2 januari",
                races: [
                    { name: "Sprint, herrar", tv: "11:25-12:45" },
                    { name: "Sprint, damer", tv: "14:10-15:25" }
                ]
            },
            {
                date: "3 januari",
                races: [
                    { name: "Stafett, herrar", tv: "11:35-12:55" },
                    { name: "Stafett, damer", tv: "14:15-15:30" }
                ]
            }
        ]
    },
    {
        dates: "6–10 januari 2027",
        location: "Ruhpolding, Tyskland",
        events: [
            {
                date: "6 januari",
                races: [
                    { name: "Stafett, damer", tv: "14:05-15:45" }
                ]
            },
            {
                date: "7 januari",
                races: [
                    { name: "Stafett, herrar", tv: "14:05-15:40" },
                    { name: "Sprint, damer", tv: "14:05-15:40" }
                ]
            },
            {
                date: "9 januari",
                races: [
                    { name: "Sprint, herrar", tv: "14:30-15:50" }
                ]
            },
            {
                date: "10 januari",
                races: [
                    { name: "Jaktstart, damer", tv: "12:00-12:45" },
                    { name: "Jaktstart, herrar", tv: "14:45-15:30" }
                ]
            }
        ]
    },
    {
        dates: "14–17 januari 2027",
        location: "Antholz, Italien",
        events: [
            {
                date: "14 januari",
                races: [
                    { name: "Distans, herrar", tv: "14:05-16:10" }
                ]
            },
            {
                date: "15 januari",
                races: [
                    { name: "Distans, damer", tv: "14:05-16:00" }
                ]
            },
            {
                date: "16 januari",
                races: [
                    { name: "Singelmixedstafett", tv: "11:45-12:30" },
                    { name: "Mixedstafett", tv: "14:30-15:40" }
                ]
            },
            {
                date: "17 januari",
                races: [
                    { name: "Masstart, herrar", tv: "12:45-13:30" },
                    { name: "Masstart, damer", tv: "15:00-15:45" }
                ]
            }
        ]
    },
    {
        dates: "21–24 januari 2027",
        location: "Nové Město, Tjeckien",
        events: [
            {
                date: "21 januari",
                races: [
                    { name: "Sprint, damer", tv: "16:20-17:55" }
                ]
            },
            {
                date: "22 januari",
                races: [
                    { name: "Sprint, herrar", tv: "16:30-17:45" }
                ]
            },
            {
                date: "23 januari",
                races: [
                    { name: "Masstart, damer", tv: "14:45-15:30" },
                    { name: "Stafett, herrar", tv: "17:00-18:20" }
                ]
            },
            {
                date: "24 januari",
                races: [
                    { name: "Stafett, damer", tv: "14:35-15:55" },
                    { name: "Masstart, damer", tv: "14:45-15:30" },
                    { name: "Masstart, herrar", tv: "17:10-17:55" }
                ]
            }
        ]
    },
    {
        dates: "3–7 mars 2027",
        location: "Oberhof, Tyskland",
        events: [
            {
                date: "3 mars",
                races: [
                    { name: "Sprint, herrar", tv: "15:30-16:45" }
                ]
            },
            {
                date: "5 mars",
                races: [
                    { name: "Sprint, damer", tv: "15:30-16:45" }
                ]
            },
            {
                date: "6 mars",
                races: [
                    { name: "Jaktstart, herrar", tv: "13:45-14:30" },
                    { name: "Jaktstart, damer", tv: "16:00-16:45" }
                ]
            },
            {
                date: "7 mars",
                races: [
                    { name: "Stafett, herrar", tv: "12:45-16:05" },
                    { name: "Stafett, damer", tv: "15:30-16:50" }
                ]
            }
        ]
    },
    {
        dates: "11–14 mars 2027",
        location: "Östersund, Sverige",
        events: [
            {
                date: "11 mars",
                races: [
                    { name: "Distans, damer", tv: "16:10-17:55" }
                ]
            },
            {
                date: "12 mars",
                races: [
                    { name: "Distans, herrar", tv: "16:10-18:00" }
                ]
            },
            {
                date: "13 mars",
                races: [
                    { name: "Singelmixedstafett", tv: "14:30-15:15" },
                    { name: "Mixedstafett", tv: "17:10-18:20" }
                ]
            },
            {
                date: "14 mars",
                races: [
                    { name: "Masstart, damer", tv: "14:30-15:15" },
                    { name: "Masstart, herrar", tv: "17:10-17:55" }
                ]
            }
        ]
    },
    {
        dates: "18–21 mars 2027",
        location: "Holmenkollen, Norge",
        events: [
            {
                date: "18 mars",
                races: [
                    { name: "Sprint, herrar", tv: "16:30-17:45" }
                ]
            },
            {
                date: "19 mars",
                races: [
                    { name: "Sprint, damer", tv: "16:30-17:50" }
                ]
            },
            {
                date: "20 mars",
                races: [
                    { name: "Jaktstart, herrar", tv: "14:45-15:30" },
                    { name: "Jaktstart, damer", tv: "17:00-17:45" }
                ]
            },
            {
                date: "21 mars",
                races: [
                    { name: "Masstart, herrar", tv: "13:30-14:15" },
                    { name: "Masstart, damer", tv: "16:00-16:45" }
                ]
            }
        ]
    }
];

// Cross Country Skiing World Cup 2026/2027 (källa: Aftonbladet, svenska starttider)
const crossCountrySchedule = [
    { date: "2026-11-27", location: "Ruka", time: "10.30", event: "10 km, klassisk stil, intervallstart, damer" },
    { date: "2026-11-27", location: "Ruka", time: "13.15", event: "10 km, klassisk stil, intervallstart, herrar" },
    { date: "2026-11-28", location: "Ruka", time: "08.45", event: "Sprint, klassisk stil, kval, damer och herrar" },
    { date: "2026-11-28", location: "Ruka", time: "11.15", event: "Sprint, klassisk stil, finalpass, damer och herrar" },
    { date: "2026-11-29", location: "Ruka", time: "10.00", event: "20 km, fristil, masstart, herrar" },
    { date: "2026-11-29", location: "Ruka", time: "11.55", event: "20 km, fristil, masstart, damer" },
    { date: "2026-12-04", location: "Trondheim", time: "09.30", event: "10 km, klassisk stil, intervallstart, damer" },
    { date: "2026-12-04", location: "Trondheim", time: "12.15", event: "10 km, klassisk stil, intervallstart, herrar" },
    { date: "2026-12-05", location: "Trondheim", time: "10.15", event: "Sprint, fristil, kval, damer" },
    { date: "2026-12-05", location: "Trondheim", time: "10.45", event: "Sprint, fristil, kval, herrar" },
    { date: "2026-12-05", location: "Trondheim", time: "12.45", event: "Sprint, fristil, final, damer" },
    { date: "2026-12-05", location: "Trondheim", time: "13.15", event: "Sprint, fristil, final, herrar" },
    { date: "2026-12-06", location: "Trondheim", time: "10.30", event: "Skiathlon, 20 km, herrar" },
    { date: "2026-12-06", location: "Trondheim", time: "12.30", event: "Skiathlon, 20 km, damer" },
    { date: "2026-12-11", location: "Davos", time: "16.00", event: "Lagsprint, fristil, kval, damer" },
    { date: "2026-12-11", location: "Davos", time: "16.30", event: "Lagsprint, fristil, kval, herrar" },
    { date: "2026-12-11", location: "Davos", time: "18.00", event: "Lagsprint, fristil, final, damer" },
    { date: "2026-12-11", location: "Davos", time: "18.30", event: "Lagsprint, fristil, final, herrar" },
    { date: "2026-12-12", location: "Davos", time: "14.45", event: "Sprint, fristil, kval, damer" },
    { date: "2026-12-12", location: "Davos", time: "15.15", event: "Sprint, fristil, kval, herrar" },
    { date: "2026-12-12", location: "Davos", time: "18.00", event: "Sprint, fristil, final, damer" },
    { date: "2026-12-12", location: "Davos", time: "18.30", event: "Sprint, fristil, final, herrar" },
    { date: "2026-12-13", location: "Davos", time: "11.00", event: "5 km, fristil, masstart i heat, damer" },
    { date: "2026-12-13", location: "Davos", time: "14.00", event: "5 km, fristil, masstart i heat, herrar" },
    { date: "2027-01-01", location: "Les Rousses (Tour de Ski)", time: "11.45", event: "Sprint, fristil, kval, damer och herrar" },
    { date: "2027-01-01", location: "Les Rousses (Tour de Ski)", time: "14.15", event: "Sprint, fristil, final, damer och herrar" },
    { date: "2027-01-02", location: "Les Rousses (Tour de Ski)", time: "10.15", event: "20 km, klassisk stil, masstart, damer" },
    { date: "2027-01-02", location: "Les Rousses (Tour de Ski)", time: "14.15", event: "20 km, klassisk stil, masstart, herrar" },
    { date: "2027-01-03", location: "Les Rousses (Tour de Ski)", time: "13.15", event: "15 km, fristil, jaktstart, damer" },
    { date: "2027-01-03", location: "Les Rousses (Tour de Ski)", time: "15.30", event: "15 km, fristil, jaktstart, herrar" },
    { date: "2027-01-05", location: "Oberstdorf (Tour de Ski)", time: "13.15", event: "15 km, klassisk stil, masstart, herrar" },
    { date: "2027-01-05", location: "Oberstdorf (Tour de Ski)", time: "15.40", event: "15 km, klassisk stil, masstart, damer" },
    { date: "2027-01-06", location: "Oberstdorf (Tour de Ski)", time: "13.00", event: "5 km, fristil, masstart i heat, damer" },
    { date: "2027-01-06", location: "Oberstdorf (Tour de Ski)", time: "15.30", event: "5 km, fristil, masstart i heat, herrar" },
    { date: "2027-01-08", location: "Val di Fiemme (Tour de Ski)", time: "13.00", event: "Skiathlon, 15 km, damer" },
    { date: "2027-01-08", location: "Val di Fiemme (Tour de Ski)", time: "15.30", event: "Skiathlon, 15 km, herrar" },
    { date: "2027-01-09", location: "Val di Fiemme (Tour de Ski)", time: "12.30", event: "Sprint, fristil, kval, damer" },
    { date: "2027-01-09", location: "Val di Fiemme (Tour de Ski)", time: "13.00", event: "Sprint, fristil, kval, herrar" },
    { date: "2027-01-09", location: "Val di Fiemme (Tour de Ski)", time: "15.00", event: "Sprint, fristil, final, damer" },
    { date: "2027-01-09", location: "Val di Fiemme (Tour de Ski)", time: "15.30", event: "Sprint, fristil, final, herrar" },
    { date: "2027-01-10", location: "Val di Fiemme (Tour de Ski)", time: "12.35", event: "10 km, fristil, masstart, damer" },
    { date: "2027-01-10", location: "Val di Fiemme (Tour de Ski)", time: "15.40", event: "10 km, fristil, masstart, herrar" },
    { date: "2027-01-22", location: "Engadin", time: "15.00", event: "Mixstafett, 4x5 km" },
    { date: "2027-01-23", location: "Engadin", time: "12.45", event: "Sprint, fristil, kval, damer och herrar" },
    { date: "2027-01-23", location: "Engadin", time: "15.15", event: "Sprint, fristil, final, damer och herrar" },
    { date: "2027-01-24", location: "Engadin", time: "11.20", event: "20 km, fristil, masstart, herrar" },
    { date: "2027-01-24", location: "Engadin", time: "14.30", event: "20 km, fristil, masstart, damer" },
    { date: "2027-01-29", location: "Toblach", time: "13.00", event: "10 km, fristil, intervallstart, herrar" },
    { date: "2027-01-29", location: "Toblach", time: "14.45", event: "10 km, fristil, intervallstart, damer" },
    { date: "2027-01-30", location: "Toblach", time: "11.45", event: "Sprint, fristil, kval, damer och herrar" },
    { date: "2027-01-30", location: "Toblach", time: "14.15", event: "Sprint, fristil, final, damer och herrar" },
    { date: "2027-01-31", location: "Toblach", time: "10.00", event: "20 km, klassisk stil, masstart, herrar" },
    { date: "2027-01-31", location: "Toblach", time: "12.00", event: "20 km, klassisk stil, masstart, damer" },
    { date: "2027-02-12", location: "Lahti", time: "15.30", event: "Sprint, klassisk stil, kval, damer" },
    { date: "2027-02-12", location: "Lahti", time: "16.00", event: "Sprint, klassisk stil, kval, herrar" },
    { date: "2027-02-12", location: "Lahti", time: "18.00", event: "Sprint, klassisk stil, final, damer" },
    { date: "2027-02-12", location: "Lahti", time: "18.25", event: "Sprint, klassisk stil, final, herrar" },
    { date: "2027-02-13", location: "Lahti", time: "11.00", event: "Skiathlon, 20 km, herrar" },
    { date: "2027-02-13", location: "Lahti", time: "14.00", event: "Skiathlon, 20 km, damer" },
    { date: "2027-02-14", location: "Lahti", time: "12.00", event: "10 km, klassisk stil, intervallstart, damer" },
    { date: "2027-02-14", location: "Lahti", time: "14.40", event: "10 km, klassisk stil, intervallstart, herrar" },
    { date: "2027-03-13", location: "Oslo", time: "10.30", event: "50 km, klassisk stil, masstart, herrar" },
    { date: "2027-03-14", location: "Oslo", time: "11.30", event: "50 km, klassisk stil, masstart, damer" },
    { date: "2027-03-16", location: "Drammen", time: "13.45", event: "Sprint, klassisk stil, kval, damer" },
    { date: "2027-03-16", location: "Drammen", time: "14.15", event: "Sprint, klassisk stil, kval, herrar" },
    { date: "2027-03-16", location: "Drammen", time: "16.15", event: "Sprint, klassisk stil, final, damer" },
    { date: "2027-03-16", location: "Drammen", time: "16.45", event: "Sprint, klassisk stil, final, herrar" },
    { date: "2027-03-19", location: "Ulricehamn", time: "11.45", event: "10 km, fristil, intervallstart, herrar" },
    { date: "2027-03-19", location: "Ulricehamn", time: "14.00", event: "10 km, fristil, intervallstart, damer" },
    { date: "2027-03-20", location: "Ulricehamn", time: "10.15", event: "Sprint, fristil, kval, damer och herrar" },
    { date: "2027-03-20", location: "Ulricehamn", time: "12.45", event: "Sprint, fristil, final, damer och herrar" },
    { date: "2027-03-21", location: "Ulricehamn", time: "12.00", event: "20 km, klassisk stil, masstart, herrar" },
    { date: "2027-03-21", location: "Ulricehamn", time: "14.30", event: "20 km, klassisk stil, masstart, damer" }
];

// Ski Classics 2026/2027 (Season XVIII) – starttider från skiclassics.com
const skiClassicsSchedule = [
    { date: "2026-12-11", location: "Österrike", time: "16:10", event: "Bad Gastein Prologue, 1 km (damer)" },
    { date: "2026-12-11", location: "Österrike", time: "16:45", event: "Bad Gastein Prologue, 1 km (herrar)" },
    { date: "2026-12-13", location: "Österrike", time: "09:00", event: "Bad Gastein Criterium, 28 km (herrar)" },
    { date: "2026-12-13", location: "Österrike", time: "10:30", event: "Bad Gastein Criterium, 28 km (damer)" },
    { date: "2026-12-19", location: "Österrike", time: "10:00", event: "Bad Gastein – individuell, 7 km (damer och herrar)" },
    { date: "2026-12-20", location: "Österrike", time: "10:10", event: "Sportgastein Criterium, 30 km (damer)" },
    { date: "2026-12-20", location: "Österrike", time: "11:45", event: "Sportgastein Criterium, 30 km (herrar)" },
    { date: "2027-01-16", location: "Schweiz", time: "09:55", event: "Engadin La Diagonela, 55 km (herrar)" },
    { date: "2027-01-16", location: "Schweiz", time: "10:00", event: "Engadin La Diagonela, 55 km (damer)" },
    { date: "2027-01-17", location: "Schweiz", time: "09:45", event: "Zuoz–St. Moritz Sprint, 30 km (herrar)" },
    { date: "2027-01-17", location: "Schweiz", time: "10:00", event: "Zuoz–St. Moritz Sprint, 30 km (damer)" },
    { date: "2027-01-31", location: "Italien", time: "08:00", event: "Marcialonga, 70 km (herrar)" },
    { date: "2027-01-31", location: "Italien", time: "08:05", event: "Marcialonga, 70 km (damer)" },
    { date: "2027-02-12", location: "Tjeckien", time: "16:00", event: "Bedřichov Heat Sprint, 1,5 km (herrar)" },
    { date: "2027-02-12", location: "Tjeckien", time: "16:30", event: "Bedřichov Heat Sprint, 1,5 km (damer)" },
    { date: "2027-02-14", location: "Tjeckien", time: "08:00", event: "Jizerská50, 50 km (damer)" },
    { date: "2027-02-14", location: "Tjeckien", time: "08:30", event: "Jizerská50, 50 km (herrar)" },
    { date: "2027-02-27", location: "Sverige", time: "09:00", event: "Oxberg–Mora Sprint (Tjejvasan), 30 km (damer)" },
    { date: "2027-02-28", location: "Sverige", time: "08:30", event: "Oxberg–Mora Sprint, 30 km (herrar)" },
    { date: "2027-03-07", location: "Sverige", time: "08:00", event: "Vasaloppet, 90 km (damer och herrar)" },
    { date: "2027-03-20", location: "Norge", time: "07:45", event: "Birkebeinerrennet, 53 km (herrar)" },
    { date: "2027-03-20", location: "Norge", time: "08:00", event: "Birkebeinerrennet, 53 km (damer)" },
    { date: "2027-04-03", location: "Norge", time: "10:00", event: "Reistadløpet, 35 km (damer)" },
    { date: "2027-04-03", location: "Norge", time: "11:00", event: "Reistadløpet, 35 km (herrar)" },
    { date: "2027-04-04", location: "Norge", time: "09:00", event: "Grand Finale Summit 2 Senja, 60 km (herrar)" },
    { date: "2027-04-04", location: "Norge", time: "09:05", event: "Grand Finale Summit 2 Senja, 60 km (damer)" }
];

// IFK Kristianstad 2026/2027
const handballLeagueSchedule = [
    // Grundserie
    { date: "2026-10-19", time: "19:00", home: "IK Sävehof", away: "IFK Kristianstad" },
    { date: "2026-10-25", time: "16:00", home: "HF Karlskrona", away: "IFK Kristianstad" },
    { date: "2026-11-01", time: "15:00", home: "Skånela IF", away: "IFK Kristianstad" },
    { date: "2026-11-11", time: "19:00", home: "IFK Kristianstad", away: "Amo HK" },
    { date: "2026-11-15", time: "16:00", home: "IFK Skövde HK", away: "IFK Kristianstad" },
    { date: "2026-11-19", time: "19:00", home: "IFK Kristianstad", away: "Lugi HF" },
    { date: "2026-11-24", time: "19:00", home: "IFK Kristianstad", away: "Alingsås HK" },
    { date: "2026-11-29", time: "17:30", home: "HK Malmö", away: "IFK Kristianstad" },
    { date: "2026-12-01", time: "19:00", home: "IFK Kristianstad", away: "IFK Skövde HK" },
    { date: "2026-12-04", time: "19:00", home: "IFK Kristianstad", away: "OV Helsingborg HK" },
    { date: "2026-12-13", time: "17:00", home: "Alingsås HK", away: "IFK Kristianstad" },
    { date: "2026-12-16", time: "19:00", home: "IFK Kristianstad", away: "Skånela IF" },
    { date: "2026-12-21", time: "19:00", home: "Ystads IF HF", away: "IFK Kristianstad" },
    { date: "2026-12-27", time: "16:00", home: "Önnereds HK", away: "IFK Kristianstad" },
    { date: "2026-12-30", time: "19:00", home: "IFK Kristianstad", away: "IF Hallby HK" },
    { date: "2027-02-03", time: "19:00", home: "OV Helsingborg HK", away: "IFK Kristianstad" },
    { date: "2027-02-06", time: "16:00", home: "IFK Kristianstad", away: "HF Karlskrona" },
    { date: "2027-02-12", time: "19:00", home: "Lugi HF", away: "IFK Kristianstad" },
    { date: "2027-02-19", time: "19:00", home: "IFK Kristianstad", away: "IK Sävehof" },
    { date: "2027-03-02", time: "19:00", home: "Amo HK", away: "IFK Kristianstad" },
    { date: "2027-03-05", time: "19:00", home: "IFK Kristianstad", away: "HK Malmö" },
    { date: "2027-03-17", time: "19:00", home: "Hammarby IF HF", away: "IFK Kristianstad" }
];

// HF Karlskrona 2026/2027 (källa: hfk.se)
const karlskronaSchedule = [
    { date: "2026-09-23", time: "19:00", home: "HF Karlskrona", away: "Alingsås HK", arena: "Brinova Arena" },
    { date: "2026-09-26", time: "15:00", home: "IFK Skövde HK", away: "HF Karlskrona", arena: "Arena Skövde" },
    { date: "2026-10-02", time: "19:00", home: "HF Karlskrona", away: "Amo HK", arena: "Brinova Arena" },
    { date: "2026-10-09", time: "19:00", home: "HK Malmö", away: "HF Karlskrona", arena: "Baltiska Hallen" },
    { date: "2026-10-16", time: "20:15", home: "HF Karlskrona", away: "Lugi HF", arena: "Brinova Arena" },
    { date: "2026-10-22", time: "18:30", home: "Skånela IF", away: "HF Karlskrona", arena: "Vikingahallen" },
    { date: "2026-10-25", time: "16:00", home: "HF Karlskrona", away: "IFK Kristianstad", arena: "Brinova Arena" },
    { date: "2026-10-31", time: "18:30", home: "HF Karlskrona", away: "Hammarby IF HF", arena: "Brinova Arena" },
    { date: "2026-11-11", time: "19:00", home: "IK Sävehof", away: "HF Karlskrona", arena: "Partille Arena" },
    { date: "2026-11-14", time: "14:00", home: "HF Karlskrona", away: "Ystads IF HF", arena: "Brinova Arena" },
    { date: "2026-11-20", time: "19:00", home: "OV Helsingborg HK", away: "HF Karlskrona", arena: "Idrottens Hus Helsingborg" },
    { date: "2026-11-25", time: "19:00", home: "HF Karlskrona", away: "Önnereds HK", arena: "Brinova Arena" },
    { date: "2026-12-07", time: "19:00", home: "Ystads IF HF", away: "HF Karlskrona", arena: "Ystad Arena" },
    { date: "2026-12-11", time: "19:00", home: "IF Hallby HK", away: "HF Karlskrona", arena: "Jönköpings Idrottshus" },
    { date: "2026-12-16", time: "19:00", home: "Hammarby IF HF", away: "HF Karlskrona", arena: "Eriksdalshallen" },
    { date: "2026-12-20", time: "16:00", home: "HF Karlskrona", away: "IK Sävehof", arena: "Brinova Arena" },
    { date: "2026-12-26", time: "17:00", home: "Amo HK", away: "HF Karlskrona", arena: "Craft Arena, Kosta" },
    { date: "2026-12-30", time: "19:00", home: "HF Karlskrona", away: "OV Helsingborg HK", arena: "Brinova Arena" },
    { date: "2027-02-03", time: "19:00", home: "HF Karlskrona", away: "HK Malmö", arena: "Brinova Arena" },
    { date: "2027-02-06", time: "16:00", home: "IFK Kristianstad", away: "HF Karlskrona", arena: "Kristianstad Arena" },
    { date: "2027-02-12", time: "19:00", home: "HF Karlskrona", away: "Skånela IF", arena: "Brinova Arena" },
    { date: "2027-02-19", time: "19:00", home: "Önnereds HK", away: "HF Karlskrona", arena: "ÖHK-Hallen" },
    { date: "2027-02-24", time: "19:00", home: "HF Karlskrona", away: "IF Hallby HK", arena: "Brinova Arena" },
    { date: "2027-03-02", time: "19:00", home: "Alingsås HK", away: "HF Karlskrona", arena: "Estrad Alingsås" },
    { date: "2027-03-06", time: "16:00", home: "HF Karlskrona", away: "IFK Skövde HK", arena: "Brinova Arena" },
    { date: "2027-03-17", time: "19:00", home: "Lugi HF", away: "HF Karlskrona", arena: "Sparbanken Skåne Arena" }
];

// Damernas handbolls-EM 2026 – Sveriges matcher (källa: SVT)
const handballEmSchedule = [
    { round: "Gruppspel", date: "2026-12-04", time: "18:00", home: "Sverige", away: "Tyskland" },
    { round: "Gruppspel", date: "2026-12-06", time: "15:30", home: "Sverige", away: "Slovakien" },
    { round: "Gruppspel", date: "2026-12-08", time: "20:30", home: "Serbien", away: "Sverige" },
    { round: "Huvudrunda", date: "2026-12-11", time: "15:30", home: "Kroatien", away: "Sverige" },
    { round: "Huvudrunda", date: "2026-12-13", time: "20:30", home: "Nederländerna", away: "Sverige" },
    { round: "Huvudrunda", date: "2026-12-15", time: "18:00", home: "Frankrike", away: "Sverige" },
    { round: "Huvudrunda", date: "2026-12-16", time: "20:30", home: "Polen", away: "Sverige" },
    { round: "Placering 5–6", date: "2026-12-18", time: "15:00", home: "Sverige", away: "TBD", ev: true },
    { round: "Semifinal", date: "2026-12-18", time: "17:45 / 20:30", home: "Sverige", away: "TBD", ev: true },
    { round: "Bronsmatch", date: "2026-12-20", time: "15:15", home: "Sverige", away: "TBD", ev: true },
    { round: "Final", date: "2026-12-20", time: "18:00", home: "Sverige", away: "TBD", ev: true }
];

// Malmö FF – Allsvenskan 2026
const allsvenskanSchedule = [
    { date: "2026-10-12", time: "19:00", home: "Malmö FF", away: "Kalmar FF" },
    { date: "2026-10-18", time: "16:30", home: "Malmö FF", away: "BK Häcken" },
    { date: "2026-10-23", time: "19:00", home: "IF Elfsborg", away: "Malmö FF" },
    { date: "2026-10-28", time: "19:00", home: "Halmstads BK", away: "Malmö FF" },
    { date: "2026-11-01", time: "14:00", home: "Malmö FF", away: "Hammarby" },
    { date: "2026-11-08", time: "14:00", home: "IFK Göteborg", away: "Malmö FF" },
    { date: "2026-11-21", time: "15:00", home: "Mjällby AIF", away: "Malmö FF" },
    { date: "2026-11-29", time: "15:00", home: "Malmö FF", away: "IF Brommapojkarna" }
];

// Packers 2025 NFL Season Schedule (Swedish Times)
const packersSchedule = [
    {
        week: 1,
        date: "September 7, 2025",
        time: "22:25",
        opponent: "Detroit Lions",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 2,
        date: "September 11, 2025",
        time: "02:15",
        opponent: "Washington Commanders",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 3,
        date: "September 21, 2025",
        time: "19:00",
        opponent: "Cleveland Browns",
        location: "away",
        stadium: "Cleveland Browns Stadium"
    },
    {
        week: 4,
        date: "September 28, 2025",
        time: "00:20",
        opponent: "Dallas Cowboys",
        location: "away",
        stadium: "AT&T Stadium"
    },
    {
        week: 5,
        date: "October 5, 2025",
        time: "BYE WEEK",
        opponent: null,
        location: null,
        stadium: null
    },
    {
        week: 6,
        date: "October 12, 2025",
        time: "22:25",
        opponent: "Cincinnati Bengals",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 7,
        date: "October 19, 2025",
        time: "22:25",
        opponent: "Arizona Cardinals",
        location: "away",
        stadium: "State Farm Stadium"
    },
    {
        week: 8,
        date: "October 26, 2025",
        time: "02:20",
        opponent: "Pittsburgh Steelers",
        location: "away",
        stadium: "Acrisure Stadium"
    },
    {
        week: 9,
        date: "November 2, 2025",
        time: "19:00",
        opponent: "Carolina Panthers",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 10,
        date: "November 10, 2025",
        time: "01:15",
        opponent: "Philadelphia Eagles",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 11,
        date: "November 16, 2025",
        time: "19:00",
        opponent: "New York Giants",
        location: "away",
        stadium: "MetLife Stadium"
    },
    {
        week: 12,
        date: "November 23, 2025",
        time: "19:00",
        opponent: "Minnesota Vikings",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 13,
        date: "November 27, 2025",
        time: "19:00",
        opponent: "Detroit Lions",
        location: "away",
        stadium: "Ford Field"
    },
    {
        week: 14,
        date: "December 7, 2025",
        time: "22:25",
        opponent: "Chicago Bears",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 15,
        date: "December 14, 2025",
        time: "22:25",
        opponent: "Denver Broncos",
        location: "away",
        stadium: "Empower Field at Mile High"
    },
    {
        week: 16,
        date: "December 20, 2025",
        time: "02:20",
        opponent: "Chicago Bears",
        location: "away",
        stadium: "Soldier Field"
    },
    {
        week: 17,
        date: "December 28, 2025",
        time: "02:00",
        opponent: "Baltimore Ravens",
        location: "home",
        stadium: "Lambeau Field"
    },
    {
        week: 18,
        date: "January 4, 2026",
        time: "TBD",
        opponent: "Minnesota Vikings",
        location: "away",
        stadium: "U.S. Bank Stadium"
    }
];


// NFL Playoffs 2026
const nflPlayoffsSchedule = [
    // NFC Wild Card
    { date: "2026-01-10", time: "22:30", home: "Panthers", away: "Rams", conference: "NFC", round: "Wild Card" },
    { date: "2026-01-11", time: "02:00", home: "Bears", away: "Packers", conference: "NFC", round: "Wild Card", packers: true },
    { date: "2026-01-11", time: "22:30", home: "Eagles", away: "49ers", conference: "NFC", round: "Wild Card" },
    // AFC Wild Card
    { date: "2026-01-11", time: "19:00", home: "Jaguars", away: "Bills", conference: "AFC", round: "Wild Card" },
    { date: "2026-01-12", time: "02:00", home: "Patriots", away: "Chargers", conference: "AFC", round: "Wild Card" },
    { date: "2026-01-13", time: "02:15", home: "Steelers", away: "Texans", conference: "AFC", round: "Wild Card" },
    // Divisional Round
    { date: "2026-01-17", time: "22:30", home: "Broncos", away: "Bills", conference: "AFC", round: "Divisional" },
    { date: "2026-01-18", time: "02:00", home: "Seahawks", away: "49ers", conference: "NFC", round: "Divisional" },
    { date: "2026-01-18", time: "21:00", home: "Patriots", away: "Texans", conference: "AFC", round: "Divisional" },
    { date: "2026-01-19", time: "00:30", home: "Bears", away: "Rams", conference: "NFC", round: "Divisional" },
    // Conference Championships
    { date: "2026-01-25", time: "21:00", home: "Broncos", away: "Patriots", conference: "AFC", round: "AFC Championship" },
    { date: "2026-01-26", time: "00:30", home: "Seahawks", away: "Rams", conference: "NFC", round: "NFC Championship" },
    // Super Bowl
    { date: "2026-02-08", time: "00:30", home: "Seahawks", away: "Patriots", conference: "", round: "Super Bowl LX" }
];

const f1Schedule = [
    {
        name: "Kinas Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-03-13", time: "04:30" },
            { name: "Sprintkvalificering", date: "2026-03-13", time: "08:30" },
            { name: "Sprint", date: "2026-03-14", time: "04:00" },
            { name: "Kvalificering", date: "2026-03-14", time: "08:00" },
            { name: "Grand Prix", date: "2026-03-15", time: "08:00" }
        ]
    },
    {
        name: "Japans Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-03-27", time: "03:30" },
            { name: "Fri Träning 2", date: "2026-03-27", time: "07:00" },
            { name: "Fri Träning 3", date: "2026-03-28", time: "03:30" },
            { name: "Kvalificering", date: "2026-03-28", time: "07:00" },
            { name: "Grand Prix", date: "2026-03-29", time: "07:00" }
        ]
    },
    {
        name: "Bahrains Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-04-10", time: "13:30" },
            { name: "Fri Träning 2", date: "2026-04-10", time: "17:00" },
            { name: "Fri Träning 3", date: "2026-04-11", time: "14:30" },
            { name: "Kvalificering", date: "2026-04-11", time: "18:00" },
            { name: "Grand Prix", date: "2026-04-12", time: "17:00" }
        ]
    },
    {
        name: "Saudiarabiens Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-04-17", time: "15:30" },
            { name: "Fri Träning 2", date: "2026-04-17", time: "19:00" },
            { name: "Fri Träning 3", date: "2026-04-18", time: "15:30" },
            { name: "Kvalificering", date: "2026-04-18", time: "19:00" },
            { name: "Grand Prix", date: "2026-04-19", time: "19:00" }
        ]
    },
    {
        name: "Miamis Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-05-01", time: "18:30" },
            { name: "Sprintkvalificering", date: "2026-05-01", time: "22:30" },
            { name: "Sprint", date: "2026-05-02", time: "18:00" },
            { name: "Kvalificering", date: "2026-05-02", time: "22:00" },
            { name: "Grand Prix", date: "2026-05-03", time: "22:00" }
        ]
    },
    {
        name: "Kanadas Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-05-22", time: "18:30" },
            { name: "Sprintkvalificering", date: "2026-05-22", time: "22:30" },
            { name: "Sprint", date: "2026-05-23", time: "18:00" },
            { name: "Kvalificering", date: "2026-05-23", time: "22:00" },
            { name: "Grand Prix", date: "2026-05-24", time: "22:00" }
        ]
    },
    {
        name: "Monacos Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-06-05", time: "13:30" },
            { name: "Fri Träning 2", date: "2026-06-05", time: "17:00" },
            { name: "Fri Träning 3", date: "2026-06-06", time: "12:30" },
            { name: "Kvalificering", date: "2026-06-06", time: "16:00" },
            { name: "Grand Prix", date: "2026-06-07", time: "15:00" }
        ]
    },
    {
        name: "Barcelona-Catalunya",
        sessions: [
            { name: "Fri Träning 1", date: "2026-06-12", time: "13:30" },
            { name: "Fri Träning 2", date: "2026-06-12", time: "17:00" },
            { name: "Fri Träning 3", date: "2026-06-13", time: "12:30" },
            { name: "Kvalificering", date: "2026-06-13", time: "16:00" },
            { name: "Grand Prix", date: "2026-06-14", time: "15:00" }
        ]
    },
    {
        name: "Österrikes Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-06-26", time: "13:30" },
            { name: "Fri Träning 2", date: "2026-06-26", time: "17:00" },
            { name: "Fri Träning 3", date: "2026-06-27", time: "12:30" },
            { name: "Kvalificering", date: "2026-06-27", time: "16:00" },
            { name: "Grand Prix", date: "2026-06-28", time: "15:00" }
        ]
    },
    {
        name: "Storbritanniens Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-07-03", time: "13:30" },
            { name: "Sprintkvalificering", date: "2026-07-03", time: "17:30" },
            { name: "Sprint", date: "2026-07-04", time: "13:00" },
            { name: "Kvalificering", date: "2026-07-04", time: "17:00" },
            { name: "Grand Prix", date: "2026-07-05", time: "16:00" }
        ]
    },
    {
        name: "Belgiens Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-07-17", time: "13:30" },
            { name: "Fri Träning 2", date: "2026-07-17", time: "17:00" },
            { name: "Fri Träning 3", date: "2026-07-18", time: "12:30" },
            { name: "Kvalificering", date: "2026-07-18", time: "16:00" },
            { name: "Grand Prix", date: "2026-07-19", time: "15:00" }
        ]
    },
    {
        name: "Ungerns Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-07-24", time: "13:30" },
            { name: "Fri Träning 2", date: "2026-07-24", time: "17:00" },
            { name: "Fri Träning 3", date: "2026-07-25", time: "12:30" },
            { name: "Kvalificering", date: "2026-07-25", time: "16:00" },
            { name: "Grand Prix", date: "2026-07-26", time: "15:00" }
        ]
    },
    {
        name: "Nederländernas Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-08-21", time: "12:30" },
            { name: "Sprintkvalificering", date: "2026-08-21", time: "16:30" },
            { name: "Sprint", date: "2026-08-22", time: "12:00" },
            { name: "Kvalificering", date: "2026-08-22", time: "16:00" },
            { name: "Grand Prix", date: "2026-08-23", time: "15:00" }
        ]
    },
    {
        name: "Italiens Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-09-04", time: "12:30" },
            { name: "Fri Träning 2", date: "2026-09-04", time: "16:00" },
            { name: "Fri Träning 3", date: "2026-09-05", time: "12:30" },
            { name: "Kvalificering", date: "2026-09-05", time: "16:00" },
            { name: "Grand Prix", date: "2026-09-06", time: "15:00" }
        ]
    },
    {
        name: "Spaniens Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-09-11", time: "13:30" },
            { name: "Fri Träning 2", date: "2026-09-11", time: "17:00" },
            { name: "Fri Träning 3", date: "2026-09-12", time: "12:30" },
            { name: "Kvalificering", date: "2026-09-12", time: "16:00" },
            { name: "Grand Prix", date: "2026-09-13", time: "15:00" }
        ]
    },
    {
        name: "Azerbaijans Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-09-24", time: "10:30" },
            { name: "Fri Träning 2", date: "2026-09-24", time: "14:00" },
            { name: "Fri Träning 3", date: "2026-09-25", time: "10:30" },
            { name: "Kvalificering", date: "2026-09-25", time: "14:00" },
            { name: "Grand Prix", date: "2026-09-26", time: "13:00" }
        ]
    },
    {
        name: "Singapores Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-10-09", time: "10:30" },
            { name: "Sprintkvalificering", date: "2026-10-09", time: "14:30" },
            { name: "Sprint", date: "2026-10-10", time: "11:00" },
            { name: "Kvalificering", date: "2026-10-10", time: "15:00" },
            { name: "Grand Prix", date: "2026-10-11", time: "14:00" }
        ]
    },
    {
        name: "USA:s Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-10-23", time: "19:30" },
            { name: "Fri Träning 2", date: "2026-10-23", time: "23:00" },
            { name: "Fri Träning 3", date: "2026-10-24", time: "19:30" },
            { name: "Kvalificering", date: "2026-10-24", time: "23:00" },
            { name: "Grand Prix", date: "2026-10-25", time: "21:00" }
        ]
    },
    {
        name: "Mexikos Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-10-30", time: "19:30" },
            { name: "Fri Träning 2", date: "2026-10-30", time: "23:00" },
            { name: "Fri Träning 3", date: "2026-10-31", time: "18:30" },
            { name: "Kvalificering", date: "2026-10-31", time: "22:00" },
            { name: "Grand Prix", date: "2026-11-01", time: "21:00" }
        ]
    },
    {
        name: "Brasiliens Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-11-06", time: "16:30" },
            { name: "Fri Träning 2", date: "2026-11-06", time: "20:00" },
            { name: "Fri Träning 3", date: "2026-11-07", time: "15:30" },
            { name: "Kvalificering", date: "2026-11-07", time: "19:00" },
            { name: "Grand Prix", date: "2026-11-08", time: "18:00" }
        ]
    },
    {
        name: "Las Vegas Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-11-20", time: "01:30" },
            { name: "Fri Träning 2", date: "2026-11-20", time: "05:00" },
            { name: "Fri Träning 3", date: "2026-11-21", time: "01:30" },
            { name: "Kvalificering", date: "2026-11-21", time: "05:00" },
            { name: "Grand Prix", date: "2026-11-22", time: "05:00" }
        ]
    },
    {
        name: "Qatars Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-11-27", time: "14:30" },
            { name: "Fri Träning 2", date: "2026-11-27", time: "18:00" },
            { name: "Fri Träning 3", date: "2026-11-28", time: "15:30" },
            { name: "Kvalificering", date: "2026-11-28", time: "19:00" },
            { name: "Grand Prix", date: "2026-11-29", time: "17:00" }
        ]
    },
    {
        name: "Abu Dhabis Grand Prix",
        sessions: [
            { name: "Fri Träning 1", date: "2026-12-04", time: "10:30" },
            { name: "Fri Träning 2", date: "2026-12-04", time: "14:00" },
            { name: "Fri Träning 3", date: "2026-12-05", time: "11:30" },
            { name: "Kvalificering", date: "2026-12-05", time: "15:00" },
            { name: "Grand Prix", date: "2026-12-06", time: "14:00" }
        ]
    }
];

// DOM Elements
const scheduleContainer = document.getElementById('schedule-container');

// Helper function to parse dates from different formats
function parseDate(dateString) {
    // Remove day names in parentheses like (Tors), (Lör), (Mån)
    let cleanDate = dateString.replace(/\s*\([^)]*\)/g, '');
    
    // Try ISO format first: "2025-11-15"
    const isoMatch = cleanDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoMatch) {
        const year = parseInt(isoMatch[1]);
        const month = parseInt(isoMatch[2]) - 1; // Month is 0-indexed
        const day = parseInt(isoMatch[3]);
        return new Date(year, month, day);
    }
    
    // Swedish month names to numbers
    const monthMap = {
        'januari': 0, 'februari': 1, 'mars': 2, 'april': 3,
        'maj': 4, 'juni': 5, 'juli': 6, 'augusti': 7,
        'september': 8, 'oktober': 9, 'november': 10, 'december': 11,
        'jan': 0, 'feb': 1, 'mar': 2, 'apr': 3,
        'maj': 4, 'jun': 5, 'jul': 6, 'aug': 7,
        'sep': 8, 'okt': 9, 'nov': 10, 'dec': 11
    };
    
    // Try Swedish format: "29 november" or "7 december 2025"
    const swedishMatch = cleanDate.match(/(\d{1,2})\s+(januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december|jan|feb|mar|apr|maj|jun|jul|aug|sep|okt|nov|dec)(?:\s+(\d{4}))?/i);
    if (swedishMatch) {
        const day = parseInt(swedishMatch[1]);
        const month = monthMap[swedishMatch[2].toLowerCase()];
        let year = swedishMatch[3] ? parseInt(swedishMatch[3]) : null;
        
        // If no year specified, determine based on current date
        if (!year) {
            const now = new Date();
            const currentYear = now.getFullYear();
            const currentMonth = now.getMonth();
            
            // For winter sports season spanning Oct-Mar:
            // - If we're in Jan-Jun and month is Oct-Dec, it's previous year
            // - If we're in Jul-Dec and month is Jan-May, it's next year
            // - Otherwise, it's current year
            if (currentMonth <= 5 && month >= 9) {
                // We're in Jan-Jun, event is in Oct-Dec -> previous year
                year = currentYear - 1;
            } else if (currentMonth >= 6 && month <= 4) {
                // We're in Jul-Dec, event is in Jan-May -> next year
                year = currentYear + 1;
            } else {
                year = currentYear;
            }
        }
        return new Date(year, month, day);
    }
    
    // Try American format: "September 7, 2025" or "November 16, 2025"
    const americanMatch = cleanDate.match(/(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),?\s+(\d{4})/i);
    if (americanMatch) {
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const month = monthNames.findIndex(m => m.toLowerCase() === americanMatch[1].toLowerCase());
        const day = parseInt(americanMatch[2]);
        const year = parseInt(americanMatch[3]);
        return new Date(year, month, day);
    }
    
    return null;
}

// Helper function to format date to "27 nov (Tors)" format
function formatDateSwedish(date) {
    if (!date || !(date instanceof Date)) return '';
    
    const dayNames = ['Sön', 'Mån', 'Tis', 'Ons', 'Tors', 'Fre', 'Lör'];
    const monthNames = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
    
    const day = date.getDate();
    const month = monthNames[date.getMonth()];
    const dayName = dayNames[date.getDay()];
    
    return `${day} ${month} (${dayName})`;
}

// Function to get all events from all sports
function getAllEvents() {
    const events = [];
    
    // Add Packers regular season games
    packersSchedule.forEach(game => {
        if (game.opponent !== null) {
            const date = parseDate(game.date);
            if (date) {
                const description = game.location === 'home' 
                    ? `Packers – ${game.opponent}` 
                    : `${game.opponent} – Packers`;
                    
                events.push({
                    date: date,
                    dateString: formatDateSwedish(date),
                    sport: 'NFL',
                    team: 'Green Bay Packers',
                    description: description,
                    location: game.stadium,
                    time: game.time
                });
            }
        }
    });
    
    // Add NFL Playoffs games
    nflPlayoffsSchedule.forEach(game => {
        const date = parseDate(game.date);
        if (date) {
            const description = `${game.home} – ${game.away}`;
            const isPackersGame = game.packers === true;
            
            events.push({
                date: date,
                dateString: formatDateSwedish(date),
                sport: `NFL Playoffs`,
                team: isPackersGame ? 'Packers' : game.round,
                description: `${game.round}: ${description}`,
                location: game.conference,
                time: game.time
            });
        }
    });
    
    // Add Biathlon events
    biathlonSchedule.forEach(competition => {
        competition.events.forEach(event => {
            const date = parseDate(event.date);
            if (date) {
                event.races.forEach(race => {
                    // Format time: take only start time, remove channel info
                    // Example: "13:15-14:35, SVT1/SVT Play" -> "13:15"
                    let time = race.tv;
                    // Remove channel info
                    time = time.split(',')[0].trim();
                    // Take only start time if range
                    time = time.split('–')[0].split('-')[0].trim();
                    
                    events.push({
                        date: date,
                        dateString: formatDateSwedish(date),
                        sport: 'Skidskytte',
                        team: competition.location,
                        description: race.name,
                        location: competition.location,
                        time: time
                    });
                });
            }
        });
    });
    
    // Add Cross Country Skiing events
    crossCountrySchedule.forEach(race => {
        const date = parseDate(race.date);
        if (date) {
            events.push({
                date: date,
                dateString: formatDateSwedish(date),
                sport: 'Längdskidor',
                team: race.location,
                description: race.event,
                location: race.location,
                time: race.time
            });
        }
    });
    
    // Add Ski Classics events
    skiClassicsSchedule.forEach(race => {
        const date = parseDate(race.date);
        if (date) {
            events.push({
                date: date,
                dateString: formatDateSwedish(date),
                sport: 'Ski Classics',
                team: race.location,
                description: race.event,
                location: race.location,
                time: race.time
            });
        }
    });
    
    // Add IFK Kristianstad matches (skip TBD vs TBD from overview)
    handballLeagueSchedule.forEach(game => {
        if (game.home === 'TBD' && game.away === 'TBD') return;
        const date = parseDate(game.date);
        if (date) {
            const evPrefix = game.ev ? 'Ev. ' : '';
            events.push({
                date: date,
                dateString: formatDateSwedish(date),
                sport: 'Handboll',
                team: 'IFK Kristianstad',
                description: `${evPrefix}${game.home} – ${game.away}`,
                location: '-',
                time: game.time
            });
        }
    });
    
    // Add HF Karlskrona matches (skip games against IFK Kristianstad, already added above)
    karlskronaSchedule.forEach(game => {
        if (game.home === 'IFK Kristianstad' || game.away === 'IFK Kristianstad') return;
        const date = parseDate(game.date);
        if (date) {
            events.push({
                date: date,
                dateString: formatDateSwedish(date),
                sport: 'Handboll',
                team: 'HF Karlskrona',
                description: `${game.home} – ${game.away}`,
                location: game.arena,
                time: game.time
            });
        }
    });
    
    // Add women's handball EM matches (Sweden; skip possible playoff games)
    handballEmSchedule.forEach(game => {
        if (game.ev) return;
        const date = parseDate(game.date);
        if (date) {
            events.push({
                date: date,
                dateString: formatDateSwedish(date),
                sport: 'Handbolls-EM',
                team: 'Sverige',
                description: `${game.home} – ${game.away}`,
                location: 'Bratislava',
                time: game.time
            });
        }
    });
    
    // Add Allsvenskan matches (Malmö FF)
    allsvenskanSchedule.forEach(match => {
        const date = parseDate(match.date);
        if (date) {
            events.push({
                date: date,
                dateString: formatDateSwedish(date),
                sport: 'Allsvenskan',
                team: 'Malmö FF',
                description: `${match.home} – ${match.away}`,
                location: '-',
                time: match.time,
                isHighlightedTeam: true
            });
        }
    });
    
    // Add F1 Grand Prix races
    f1Schedule.forEach(gp => {
        const raceSession = gp.sessions.find(s => s.name === 'Grand Prix');
        if (raceSession) {
            const date = parseDate(raceSession.date);
            if (date) {
                events.push({
                    date: date,
                    dateString: formatDateSwedish(date),
                    sport: 'Formel 1',
                    team: gp.name,
                    description: gp.name,
                    location: '-',
                    time: raceSession.time
                });
            }
        }
    });
    
    return events;
}

// Helper function to compare events by date and time
function compareEvents(a, b) {
    // First compare dates
    const dateDiff = a.date - b.date;
    if (dateDiff !== 0) return dateDiff;
    
    // If dates are same, compare times
    const getTimeValue = (timeStr) => {
        if (!timeStr || timeStr === 'TBD' || timeStr === '–') return 9999; // Put unknown times last
        
        // Extract hours and minutes
        // Matches HH:MM or HH.MM
        const match = timeStr.match(/(\d{1,2})[:.](\d{2})/);
        if (match) {
            return parseInt(match[1]) * 60 + parseInt(match[2]);
        }
        return 9999;
    };
    
    return getTimeValue(a.time) - getTimeValue(b.time);
}

// Function to filter events for today
function getTodaysEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const allEvents = getAllEvents();
    return allEvents.filter(event => {
        return event.date >= today && event.date < tomorrow;
    }).sort(compareEvents);
}

// Function to filter events for next 7 days (excluding today)
function getUpcomingEvents() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 8);
    
    const allEvents = getAllEvents();
    return allEvents.filter(event => {
        return event.date >= tomorrow && event.date < nextWeek;
    }).sort(compareEvents);
}

// Function to create NFL table
function createNFLTable(schedule) {
    const table = document.createElement('table');
    table.className = 'schedule-table';
    
    // Find next game
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let nextGameIndex = -1;
    for (let i = 0; i < schedule.length; i++) {
        if (schedule[i].opponent !== null) {
            const gameDate = parseDate(schedule[i].date);
            if (gameDate && gameDate >= today) {
                nextGameIndex = i;
                break;
            }
        }
    }
    
    let html = `
        <caption>Packers - 2025 Schedule</caption>
        <thead>
            <tr>
                <th>Week</th>
                <th>Date</th>
                <th>Match</th>
                <th>Location</th>
                <th>Time</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    schedule.forEach((game, index) => {
        // Skip games that have already occurred
        const gameDate = parseDate(game.date);
        if (gameDate && gameDate < today && game.opponent !== null) {
            return; // Skip past games
        }
        
        // Skip BYE WEEK (opponent is null)
        if (game.opponent === null) {
            return;
        }
        
        const isNextGame = index === nextGameIndex;
        const rowClass = isNextGame ? ' class="next-event"' : '';
        
        // Format date to Swedish format
        const formattedDate = gameDate ? formatDateSwedish(gameDate) : game.date;
        
        const match = game.location === 'home' 
            ? `Packers – ${game.opponent}` 
            : `${game.opponent} – Packers`;
            
        html += `
            <tr${rowClass}>
                <td>${game.week}</td>
                <td>${formattedDate}</td>
                <td>${match}</td>
                <td>${game.stadium}</td>
                <td>${game.time}</td>
            </tr>
        `;
    });
    
    html += `</tbody>`;
    table.innerHTML = html;
    return table;
}

// Function to create biathlon tables
function createBiathlonTables(schedule) {
    const container = document.createElement('div');
    
    // Find next event date across all competitions
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let nextEventDate = null;
    for (const competition of schedule) {
        for (const event of competition.events) {
            const eventDate = parseDate(event.date);
            if (eventDate && eventDate >= today) {
                if (!nextEventDate || eventDate < nextEventDate) {
                    nextEventDate = eventDate;
                }
            }
        }
    }
    
    schedule.forEach(competition => {
        // Check if competition has any future events
        const hasFutureEvents = competition.events.some(event => {
            const eventDate = parseDate(event.date);
            return eventDate && eventDate >= today;
        });
        
        // Skip competition if all events have passed
        if (!hasFutureEvents) {
            return;
        }
        
        const section = document.createElement('div');
        section.className = 'competition-section';
        
        const title = document.createElement('div');
        title.className = 'competition-title';
        title.textContent = competition.location;
        
        const dates = document.createElement('div');
        dates.className = 'competition-dates';
        dates.textContent = competition.dates;
        
        const table = document.createElement('table');
        table.className = 'schedule-table';
        
        let html = `
            <thead>
                <tr>
                    <th>Datum</th>
                    <th>Gren</th>
                    <th>Tid</th>
                </tr>
            </thead>
            <tbody>
        `;
        
        competition.events.forEach(event => {
            const eventDate = parseDate(event.date);
            
            // Skip events that have already occurred
            if (!eventDate || eventDate < today) {
                return;
            }
            
            const isNextEvent = nextEventDate && eventDate && 
                               eventDate.getTime() === nextEventDate.getTime();
            const rowClass = isNextEvent ? ' class="next-event"' : '';
            
            // Format date to Swedish format
            const formattedDate = formatDateSwedish(eventDate);
            
            event.races.forEach((race, index) => {
                html += `
                    <tr${rowClass}>
                        <td>${index === 0 ? formattedDate : ''}</td>
                        <td>${race.name}</td>
                        <td>${race.tv}</td>
                    </tr>
                `;
            });
        });
        
        html += `</tbody>`;
        table.innerHTML = html;
        
        section.appendChild(title);
        section.appendChild(dates);
        section.appendChild(table);
        container.appendChild(section);
    });
    
    return container;
}

// Function to display NFL schedule
function displaySchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const table = createNFLTable(schedule);
    scheduleContainer.appendChild(table);
}

// Function to display biathlon schedule
function displayBiathlonSchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const tables = createBiathlonTables(schedule);
    scheduleContainer.appendChild(tables);
}

// Function to create Handball League table
function createHandballLeagueTable(schedule, caption = 'IFK Kristianstad – Handbollsligan 2026/27') {
    const table = document.createElement('table');
    table.className = 'schedule-table';
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let nextMatchIndex = -1;
    for (let i = 0; i < schedule.length; i++) {
        const matchDate = parseDate(schedule[i].date);
        if (matchDate && matchDate >= today) {
            nextMatchIndex = i;
            break;
        }
    }
    
    // Only show the Omgång column when some match has a round (e.g. playoffs)
    const showRound = schedule.some(game => game.round);
    
    let html = `
        <caption>${caption}</caption>
        <thead>
            <tr>
                ${showRound ? '<th>Omgång</th>' : ''}
                <th>Datum</th>
                <th>Tid</th>
                <th>Hemmalag</th>
                <th>Bortalag</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    let lastRound = '';
    schedule.forEach((game, index) => {
        const matchDate = parseDate(game.date);
        if (!matchDate || matchDate < today) {
            return;
        }
        
        const isNextMatch = index === nextMatchIndex;
        const evClass = game.ev ? ' ev-match' : '';
        const rowClass = isNextMatch ? `class="next-event${evClass}"` : (evClass ? `class="${evClass.trim()}"` : '');
        
        const formattedDate = formatDateSwedish(matchDate);
        const evPrefix = game.ev ? 'Ev. ' : '';
        const roundLabel = game.round !== lastRound ? game.round : '';
        lastRound = game.round;
        
        html += `
            <tr${rowClass ? ' ' + rowClass : ''}>
                ${showRound ? `<td>${roundLabel || ''}</td>` : ''}
                <td>${evPrefix}${formattedDate}</td>
                <td>${game.time}</td>
                <td>${game.home}</td>
                <td>${game.away}</td>
            </tr>
        `;
    });
    
    html += `</tbody>`;
    table.innerHTML = html;
    return table;
}

// Function to display Handball League schedule
function displayHandballLeagueSchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const table = createHandballLeagueTable(schedule);
    scheduleContainer.appendChild(table);
}

// Function to display women's handball EM schedule
function displayHandballEmSchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const table = createHandballLeagueTable(schedule, 'Handbolls-EM damer 2026 – Sveriges matcher');
    scheduleContainer.appendChild(table);
}

// Function to display HF Karlskrona schedule
function displayKarlskronaSchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const table = createHandballLeagueTable(schedule, 'HF Karlskrona – Handbollsligan 2026/27');
    scheduleContainer.appendChild(table);
}

// Function to create Allsvenskan table (Malmö FF matches only)
function createAllsvenskanTable(schedule) {
    const table = document.createElement('table');
    table.className = 'schedule-table';
    
    // Keep a match visible until roughly two hours after kick-off
    const now = new Date();
    const upcomingMatches = schedule.filter(match => {
        const matchDate = parseDate(match.date);
        if (!matchDate) return false;
        const [hours, minutes] = match.time.split(':').map(Number);
        const matchEnd = new Date(matchDate);
        matchEnd.setHours(hours + 2, minutes, 0, 0);
        return now < matchEnd;
    });
    
    let html = `
        <caption>Malmö FF – Allsvenskan 2026</caption>
        <thead>
            <tr>
                <th>Datum</th>
                <th>Tid</th>
                <th>Hemmalag</th>
                <th>Bortalag</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    upcomingMatches.forEach((match, index) => {
        const rowClass = index === 0 ? ' class="next-event"' : '';
        const formattedDate = formatDateSwedish(parseDate(match.date));
        
        html += `
            <tr${rowClass}>
                <td>${formattedDate}</td>
                <td>${match.time}</td>
                <td>${match.home}</td>
                <td>${match.away}</td>
            </tr>
        `;
    });
    
    html += `</tbody>`;
    table.innerHTML = html;
    return table;
}

// Function to display Allsvenskan schedule
function displayAllsvenskanSchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const table = createAllsvenskanTable(schedule);
    scheduleContainer.appendChild(table);
}

// Function to create F1 tables (grouped by Grand Prix)
function createF1Tables(schedule) {
    const container = document.createElement('div');

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let nextSessionDate = null;
    for (const gp of schedule) {
        for (const session of gp.sessions) {
            const sessionDate = parseDate(session.date);
            if (sessionDate && sessionDate >= today) {
                if (!nextSessionDate || sessionDate < nextSessionDate) {
                    nextSessionDate = sessionDate;
                }
            }
        }
    }

    let isFirstFutureGP = true;

    schedule.forEach(gp => {
        const hasFutureSessions = gp.sessions.some(session => {
            const sessionDate = parseDate(session.date);
            return sessionDate && sessionDate >= today;
        });

        if (!hasFutureSessions) return;

        const section = document.createElement('div');
        section.className = 'competition-section';

        const title = document.createElement('div');
        title.className = 'competition-title';
        title.textContent = gp.name;

        if (isFirstFutureGP) {
            const nextBadge = document.createElement('span');
            nextBadge.textContent = 'NÄSTA';
            nextBadge.style.cssText = 'background:#e53e3e;color:#fff;font-size:11px;padding:2px 8px;border-radius:4px;margin-left:10px;vertical-align:middle;';
            title.appendChild(nextBadge);
            isFirstFutureGP = false;
        }

        const table = document.createElement('table');
        table.className = 'schedule-table';

        let html = `
            <thead>
                <tr>
                    <th>Session</th>
                    <th>Datum</th>
                    <th>Tid</th>
                </tr>
            </thead>
            <tbody>
        `;

        gp.sessions.forEach(session => {
            const sessionDate = parseDate(session.date);
            if (!sessionDate || sessionDate < today) return;

            const isNextSession = nextSessionDate &&
                sessionDate.getTime() === nextSessionDate.getTime();
            const rowClass = isNextSession ? ' class="next-event"' : '';

            const formattedDate = formatDateSwedish(sessionDate);

            html += `
                <tr${rowClass}>
                    <td>${session.name}</td>
                    <td>${formattedDate}</td>
                    <td>${session.time}</td>
                </tr>
            `;
        });

        html += `</tbody>`;
        table.innerHTML = html;

        section.appendChild(title);
        section.appendChild(table);
        container.appendChild(section);
    });

    return container;
}

// Function to display F1 schedule
function displayF1Schedule(schedule) {
    scheduleContainer.innerHTML = '';
    const tables = createF1Tables(schedule);
    scheduleContainer.appendChild(tables);
}

// Function to create cross country skiing table
function createCrossCountryTable(schedule) {
    const table = document.createElement('table');
    table.className = 'schedule-table';
    
    // Find next race
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let nextRaceIndex = -1;
    for (let i = 0; i < schedule.length; i++) {
        const raceDate = parseDate(schedule[i].date);
        if (raceDate && raceDate >= today) {
            nextRaceIndex = i;
            break;
        }
    }
    
    let html = `
        <caption>Längdskidor - Världscupen 2026/2027</caption>
        <thead>
            <tr>
                <th>Datum</th>
                <th>Ort</th>
                <th>Tid</th>
                <th>Gren</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    schedule.forEach((race, index) => {
        // Skip races that have already occurred
        const raceDate = parseDate(race.date);
        if (!raceDate || raceDate < today) {
            return;
        }
        
        const isNextRace = index === nextRaceIndex;
        const rowClass = isNextRace ? ' class="next-event"' : '';
        
        // Format date to Swedish format
        const formattedDate = formatDateSwedish(raceDate);
        
        html += `
            <tr${rowClass}>
                <td>${formattedDate}</td>
                <td>${race.location}</td>
                <td>${race.time}</td>
                <td>${race.event}</td>
            </tr>
        `;
    });
    
    html += `</tbody>`;
    table.innerHTML = html;
    return table;
}

// Function to display cross country skiing schedule
function displayCrossCountrySchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const table = createCrossCountryTable(schedule);
    scheduleContainer.appendChild(table);
}

// Function to create Ski Classics table
function createSkiClassicsTable(schedule) {
    const table = document.createElement('table');
    table.className = 'schedule-table';
    
    // Find next race
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let nextRaceIndex = -1;
    for (let i = 0; i < schedule.length; i++) {
        const raceDate = parseDate(schedule[i].date);
        if (raceDate && raceDate >= today) {
            nextRaceIndex = i;
            break;
        }
    }
    
    let html = `
        <caption>Ski Classics 2026/2027</caption>
        <thead>
            <tr>
                <th>Datum</th>
                <th>Tid</th>
                <th>Lopp</th>
                <th>Plats</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    schedule.forEach((race, index) => {
        // Skip races that have already occurred
        const raceDate = parseDate(race.date);
        if (!raceDate || raceDate < today) {
            return;
        }
        
        const isNextRace = index === nextRaceIndex;
        const rowClass = isNextRace ? ' class="next-event"' : '';
        
        // Format date to Swedish format
        const formattedDate = formatDateSwedish(raceDate);
        
        html += `
            <tr${rowClass}>
                <td>${formattedDate}</td>
                <td>${race.time}</td>
                <td>${race.event}</td>
                <td>${race.location}</td>
            </tr>
        `;
    });
    
    html += `</tbody>`;
    table.innerHTML = html;
    return table;
}

// Function to display Ski Classics schedule
function displaySkiClassicsSchedule(schedule) {
    scheduleContainer.innerHTML = '';
    const table = createSkiClassicsTable(schedule);
    scheduleContainer.appendChild(table);
}

// Seasonal banner behind the "Idag!" title
//   jul:   1–27 december
//   nyar:  28 december – 1 januari
//   vinter: 2 januari – sista februari
function getSeasonalTheme(date) {
    const month = date.getMonth();
    const day = date.getDate();
    if (month === 11) return day >= 28 ? 'nyar' : 'jul';
    if (month === 0 && day === 1) return 'nyar';
    if (month === 0 || month === 1) return 'vinter';
    return null;
}

const seasonalThemes = {
    jul:    { lights: 14, particles: 10, glyph: '❄', icon: '🎄' },
    nyar:   { fireworks: 3, particles: 12, glyph: '✦', icon: '🥂' },
    vinter: { particles: 16, glyph: '❄', icon: '⛄' }
};

function decorateSeasonalTitle(titleElement, text, themeName) {
    const theme = seasonalThemes[themeName];
    titleElement.classList.add('season-header', `season-${themeName}`);

    const addLayer = (className, count, glyph) => {
        const layer = document.createElement('div');
        layer.className = className;
        layer.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < count; i++) {
            const span = document.createElement('span');
            if (glyph) span.textContent = glyph;
            layer.appendChild(span);
        }
        titleElement.appendChild(layer);
    };

    if (theme.particles) addLayer('season-particles', theme.particles, theme.glyph);
    if (theme.fireworks) addLayer('season-fireworks', theme.fireworks);
    if (theme.lights) addLayer('season-lights', theme.lights);

    const label = document.createElement('span');
    label.className = 'season-text';
    label.textContent = text;

    const icon = document.createElement('span');
    icon.className = 'season-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = theme.icon;

    titleElement.append(label, icon);
}

// Function to create overview table
function createOverviewTable(events, title) {
    const container = document.createElement('div');
    
    // Always create and add the title
    const titleElement = document.createElement('h2');
    titleElement.style.marginBottom = '20px';
    titleElement.style.fontSize = '24px';
    titleElement.style.fontWeight = 'bold';
    
    // Today's section: "Idag! Tis 1 dec"
    if (title === 'Dagens händelser') {
        const today = new Date();
        const dayNames = ['Sön', 'Mån', 'Tis', 'Ons', 'Tors', 'Fre', 'Lör'];
        const monthNames = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
        const todayText = `Idag! ${dayNames[today.getDay()]} ${today.getDate()} ${monthNames[today.getMonth()]}`;
        const seasonalTheme = getSeasonalTheme(today);
        if (seasonalTheme) {
            decorateSeasonalTitle(titleElement, todayText, seasonalTheme);
        } else {
            titleElement.textContent = todayText;
        }
    } else {
        titleElement.textContent = title;
    }
    
    container.appendChild(titleElement);
    
    if (events.length === 0) {
        const noEvents = document.createElement('p');
        noEvents.style.padding = '20px';
        noEvents.style.color = '#666';
        noEvents.textContent = 'Inga händelser';
        container.appendChild(noEvents);
        return container;
    }
    
    const table = document.createElement('table');
    table.className = 'schedule-table';
    
    let html = `
        <thead>
            <tr>
                <th>Tid/TV</th>
                <th>Sport</th>
                <th>Händelse</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    events.forEach(event => {
        const sportWithLocation = event.location && event.location !== '-' 
            ? `${event.sport}, ${event.location}` 
            : event.sport;
        
        const rowClass = event.isHighlightedTeam ? ' class="sweden-match"' : '';
            
        html += `
            <tr${rowClass}>
                <td>${event.time}</td>
                <td>${sportWithLocation}</td>
                <td>${event.description}</td>
            </tr>
        `;
    });
    
    html += `</tbody>`;
    table.innerHTML = html;
    container.appendChild(table);
    return container;
}

// Function to create upcoming events grouped by day
function createUpcomingEventsGroupedByDay(events, title) {
    const container = document.createElement('div');
    
    // Always create and add the main title
    const titleElement = document.createElement('h2');
    titleElement.style.marginBottom = '20px';
    titleElement.style.fontSize = '24px';
    titleElement.style.fontWeight = 'bold';
    titleElement.textContent = title;
    container.appendChild(titleElement);
    
    if (events.length === 0) {
        const noEvents = document.createElement('p');
        noEvents.style.padding = '20px';
        noEvents.style.color = '#666';
        noEvents.textContent = 'Inga händelser';
        container.appendChild(noEvents);
        return container;
    }
    
    // Group events by date
    const eventsByDate = {};
    events.forEach(event => {
        const dateKey = event.date.toDateString();
        if (!eventsByDate[dateKey]) {
            eventsByDate[dateKey] = [];
        }
        eventsByDate[dateKey].push(event);
    });
    
    // Create a section for each date
    Object.keys(eventsByDate).forEach((dateKey, index) => {
        const dayEvents = eventsByDate[dateKey];
        
        // Create date header
        const dateHeader = document.createElement('h3');
        dateHeader.style.marginTop = index > 0 ? '30px' : '10px';
        dateHeader.style.marginBottom = '10px';
        dateHeader.style.fontSize = '18px';
        dateHeader.style.fontWeight = 'bold';
        dateHeader.textContent = dayEvents[0].dateString;
        container.appendChild(dateHeader);
        
        // Create table for this day's events
        const table = document.createElement('table');
        table.className = 'schedule-table';
        
        let html = `
            <thead>
                <tr>
                    <th>Tid/TV</th>
                    <th>Sport</th>
                    <th>Händelse</th>
                </tr>
            </thead>
            <tbody>
        `;
        
        dayEvents.forEach(event => {
            const rowClass = event.isHighlightedTeam ? ' class="sweden-match"' : '';
            
            html += `
                <tr${rowClass}>
                    <td>${event.time}</td>
                    <td>${event.sport}</td>
                    <td>${event.description}</td>
                </tr>
            `;
        });
        
        html += `</tbody>`;
        table.innerHTML = html;
        container.appendChild(table);
    });
    
    return container;
}

// Function to display overview page
function displayOverview() {
    scheduleContainer.innerHTML = '';
    
    const todaysEvents = getTodaysEvents();
    const upcomingEvents = getUpcomingEvents();
    
    // Create container for both sections
    const container = document.createElement('div');
    
    // Special buttons section
    const specialSection = document.createElement('div');
    specialSection.style.marginBottom = '30px';
    specialSection.style.display = 'flex';
    specialSection.style.flexDirection = 'column';
    specialSection.style.gap = '12px';
    
    // NFL Playoffs button (dark blue/football theme) - hidden, event has passed
    /*
    const nflPlayoffsButton = document.createElement('a');
    nflPlayoffsButton.href = 'nfl-playoffs.html';
    nflPlayoffsButton.style.display = 'flex';
    nflPlayoffsButton.style.alignItems = 'center';
    nflPlayoffsButton.style.justifyContent = 'center';
    nflPlayoffsButton.style.gap = '12px';
    nflPlayoffsButton.style.padding = '16px 24px';
    nflPlayoffsButton.style.background = 'linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)';
    nflPlayoffsButton.style.color = '#fff';
    nflPlayoffsButton.style.borderRadius = '12px';
    nflPlayoffsButton.style.textDecoration = 'none';
    nflPlayoffsButton.style.fontWeight = 'bold';
    nflPlayoffsButton.style.fontSize = '18px';
    nflPlayoffsButton.style.boxShadow = '0 4px 15px rgba(30, 58, 95, 0.3)';
    nflPlayoffsButton.style.transition = 'transform 0.2s, box-shadow 0.2s';
    nflPlayoffsButton.innerHTML = '<span style="font-size: 24px;">🏈</span> NFL Playoff Bracket 2026';
    nflPlayoffsButton.onmouseenter = function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 6px 20px rgba(30, 58, 95, 0.4)';
    };
    nflPlayoffsButton.onmouseleave = function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 15px rgba(30, 58, 95, 0.3)';
    };
    
    specialSection.appendChild(nflPlayoffsButton);
    */
    
    // Mystery button - Herrgårdens Hemlighet (hidden)
    /*
    const mysteryButton = document.createElement('a');
    mysteryButton.href = 'mystery-2.html';
    mysteryButton.style.display = 'flex';
    mysteryButton.style.alignItems = 'center';
    mysteryButton.style.justifyContent = 'center';
    mysteryButton.style.gap = '12px';
    mysteryButton.style.padding = '16px 24px';
    mysteryButton.style.background = 'linear-gradient(135deg, #4c1d95 0%, #6d28d9 100%)';
    mysteryButton.style.color = '#fff';
    mysteryButton.style.borderRadius = '12px';
    mysteryButton.style.textDecoration = 'none';
    mysteryButton.style.fontWeight = 'bold';
    mysteryButton.style.fontSize = '18px';
    mysteryButton.style.boxShadow = '0 4px 15px rgba(109, 40, 217, 0.3)';
    mysteryButton.style.transition = 'transform 0.2s, box-shadow 0.2s';
    mysteryButton.innerHTML = '<span style="font-size: 24px;">📜</span> Herrgårdens Hemlighet';
    mysteryButton.onmouseenter = function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 6px 20px rgba(109, 40, 217, 0.4)';
    };
    mysteryButton.onmouseleave = function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 15px rgba(109, 40, 217, 0.3)';
    };
    
    specialSection.appendChild(mysteryButton);
    */
    if (specialSection.children.length > 0) {
        container.appendChild(specialSection);
    }
    
    // Today's events section
    const todaySection = document.createElement('div');
    todaySection.style.marginBottom = '50px';
    const todayTable = createOverviewTable(todaysEvents, 'Dagens händelser');
    todaySection.appendChild(todayTable);
    container.appendChild(todaySection);
    
    // Upcoming events section (grouped by day)
    const upcomingSection = document.createElement('div');
    const upcomingView = createUpcomingEventsGroupedByDay(upcomingEvents, 'Kommande händelser (7 dagar)');
    upcomingSection.appendChild(upcomingView);
    container.appendChild(upcomingSection);
    
    scheduleContainer.appendChild(container);
}

// Initialize the page
function init() {
    try {
        // Show overview by default
        setTimeout(() => {
            displayOverview();
        }, 500);
    } catch (error) {
        console.error('Error loading schedule:', error);
        scheduleContainer.innerHTML = `
            <div class="error">
                <h3>⚠️ Error Loading Schedule</h3>
                <p>We couldn't load the schedule. Please try refreshing the page.</p>
            </div>
        `;
    }
}

// Mobile menu toggle functionality
const menuToggle = document.getElementById('menuToggle');
const teamSelector = document.getElementById('teamSelector');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('open');
        teamSelector.classList.toggle('open');
    });
}

// Team selector functionality
document.querySelectorAll('.team-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        document.querySelectorAll('.team-btn').forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        // Close mobile menu after selection
        if (menuToggle && window.innerWidth <= 768) {
            menuToggle.classList.remove('open');
            teamSelector.classList.remove('open');
        }
        
        // Get selected sport
        const sport = this.dataset.team;
        
        // Show loading
        scheduleContainer.innerHTML = '<div class="loading"><div class="spinner"></div><p>Laddar schema...</p></div>';
        
        // Display appropriate schedule
        setTimeout(() => {
            if (sport === 'overview') {
                displayOverview();
            } else if (sport === 'packers') {
                displaySchedule(packersSchedule);
            } else if (sport === 'biathlon') {
                displayBiathlonSchedule(biathlonSchedule);
            } else if (sport === 'crosscountry') {
                displayCrossCountrySchedule(crossCountrySchedule);
            } else if (sport === 'skiclassics') {
                displaySkiClassicsSchedule(skiClassicsSchedule);
            } else if (sport === 'handball-league') {
                displayHandballLeagueSchedule(handballLeagueSchedule);
            } else if (sport === 'handball-em') {
                displayHandballEmSchedule(handballEmSchedule);
            } else if (sport === 'karlskrona') {
                displayKarlskronaSchedule(karlskronaSchedule);
            } else if (sport === 'f1') {
                displayF1Schedule(f1Schedule);
            } else if (sport === 'allsvenskan') {
                displayAllsvenskanSchedule(allsvenskanSchedule);
            }
        }, 500);
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);

