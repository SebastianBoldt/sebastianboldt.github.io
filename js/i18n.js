// Embedded translations from locales/en.json and locales/de.json.
(function () {
    const SUPPORTED = ['de', 'en'];
    const STORAGE_KEY = 'lang';
    const LOCALES = {
    "en": {
        "meta": {
            "title": "Sebastian Boldt - Mobile Application Engineer",
            "privacyTitle": "Privacy Policy - Sebastian Boldt"
        },
        "nav": {
            "expertise": "Expertise",
            "work": "Work",
            "testimonials": "Testimonials",
            "projects": "Projects",
            "blog": "Blog",
            "contact": "Contact",
            "menuLabel": "Menu",
            "languageLabel": "Language"
        },
        "hero": {
            "eyebrow": "iOS Engineer since 2012",
            "title": "Mobile Application Engineer<br /><span class=\"text-gradient\">from Hamburg.</span>",
            "bio": "I have been building native iOS apps for more than 10 years. I have shipped several apps and contributed to multiple open source projects. I work on every step of development, from the idea and prototyping through UX, UI and accessibility to implementation, continuous integration and deployment.",
            "tagline": "Design · Code · Tooling"
        },
        "coreSkills": {
            "label": "Core Skills",
            "swift": "Swift & SwiftUI / Objective-C & UIKit",
            "apple": "Deep knowledge of the Apple ecosystem",
            "pointFree": "Point-Free Ecosystem",
            "architecture": "Software Architecture",
            "uxui": "UX & UI",
            "agentic": "Agentic Coding"
        },
        "expertise": {
            "label": "What I Do",
            "heading": "Clean architecture, modular design, <span class=\"text-gradient\">maintainability.</span>",
            "intro": "I build iOS apps with a focus on these principles.",
            "architectureTitle": "Architecture & Modularity",
            "architectureBody": "I used to work with MVVM and VIPER; today I mostly use The Composable Architecture (TCA) and the Point‑Free ecosystem. I split features into their own modules with Swift Package Manager and inject dependencies explicitly. That keeps the code testable and easy to change.",
            "frameworksTitle": "Framework Knowledge",
            "frameworksBody": "I use SwiftUI every day and know UIKit from large projects. I have also worked with most iOS frameworks, from StoreKit, CloudKit and Core Data to WidgetKit, MapKit and the Accessibility APIs. For legacy code I work in Objective-C too.",
            "teamTitle": "Team Collaboration & Mentoring",
            "teamBody": "I have mentored developers and given talks on iOS topics. I have worked in large international teams with mono-repo and multi-repo setups, and in small local ones. I have automated builds and releases with Xcode Cloud, Bitrise and Jenkins.",
            "agenticTitle": "Agentic Coding",
            "agenticBody": "I work mostly in Claude Code; multi-agent setups, Skills and MCP servers are part of my daily work. Things change fast here, so I keep testing new models and tools. My native iOS experience helps me keep the \"slop layer\" out and AI-generated code maintainable."
        },
        "work": {
            "label": "Work",
            "heading": "<span class=\"text-gradient\">Where I've worked.</span>",
            "present": "Present",
            "years35": "~3.5 yrs",
            "years65": "~6.5 yrs",
            "year1": "~1 yr",
            "educationTitle": "Education",
            "educationDegree": "Master's & Bachelor's in Multimedia Engineering, Hochschule Wismar",
            "educationDetails": "Microprocessor technology, image processing, computer graphics, audio, system programming, networking, application development."
        },
        "testimonials": {
            "label": "What others say",
            "heading": "What others <span class=\"text-gradient\">say.</span>",
            "footnote": "More feedback from colleagues will be added here over time."
        },
        "projects": {
            "label": "Projects",
            "heading": "Apps I've built <span class=\"text-gradient\">in my spare time.</span>",
            "intro": "HabitBe, Pianoo, Gio+, and more.",
            "habitbeTagline": "The habit tracker for minimalists.",
            "active": "Active",
            "since": "since",
            "habitbeDesc": "A simple weekly habit tracker without extra features. Built with TCA, Core Data, CloudKit and SwiftUI.",
            "pianooTagline": "Chords. Scales. Progressions.",
            "pianooDesc": "A music theory app for chords, scales and progressions, made for writing songs and practicing.",
            "gioTagline": "Measure your range of motion.",
            "gioDesc": "Gio+ uses the camera to measure how far your elbow, knee or shoulder bends and straightens, and shows how your range of motion changes over time. Built with TCA, SQLiteData, Vision, WidgetKit, App Intents and SwiftUI.",
            "moreTitle": "More projects",
            "jellyDesc": "Open-source library for animated view controller transitions in UIKit.",
            "openSource": "Open Source",
            "soundrocketDesc": "My first App Store release (2015), a SoundCloud client I discontinued after SoundCloud shut down its public API. The project is private now.",
            "inactive": "Inactive"
        },
        "blog": {
            "label": "Blog",
            "heading": "Articles on <span class=\"text-gradient\">iOS development.</span>",
            "intro": "I used to write blog posts to learn new things. Since LLMs took off, I have not written any new ones.",
            "more": "More:"
        },
        "cta": {
            "heading": "Get <span class=\"text-gradient\">in touch</span>",
            "body": "If you want to talk about iOS development or my projects, send me a message.",
            "button": "Contact me"
        },
        "footer": {
            "tagline": "Mobile Application Engineer since 2012",
            "privacy": "Privacy",
            "home": "Home",
            "sections": "Sections",
            "links": "Links",
            "legal": "Legal"
        }
    },
    "de": {
        "meta": {
            "title": "Sebastian Boldt - Mobile Application Engineer",
            "privacyTitle": "Datenschutz - Sebastian Boldt"
        },
        "nav": {
            "expertise": "Expertise",
            "work": "Beruf",
            "testimonials": "Referenzen",
            "projects": "Projekte",
            "blog": "Blog",
            "contact": "Kontakt",
            "menuLabel": "Menü",
            "languageLabel": "Sprache"
        },
        "hero": {
            "eyebrow": "iOS Engineer seit 2012",
            "title": "Mobile Application Engineer<br /><span class=\"text-gradient\">aus Hamburg.</span>",
            "bio": "Seit über 10 Jahren entwickle ich native iOS-Apps. Ich habe mehrere Apps veröffentlicht und zu mehreren Open-Source-Projekten beigetragen. Ich übernehme jeden Schritt der Entwicklung, von der Idee und dem Prototyping über UX, UI und Barrierefreiheit bis zu Implementierung, Continuous Integration und Deployment.",
            "tagline": "Design · Code · Tooling"
        },
        "coreSkills": {
            "label": "Kernkompetenzen",
            "swift": "Swift & SwiftUI / Objective-C & UIKit",
            "apple": "Tiefes Wissen im Apple-Ökosystem",
            "pointFree": "Point-Free Ecosystem",
            "architecture": "Software-Architektur",
            "uxui": "UX & UI",
            "agentic": "Agentic Coding"
        },
        "expertise": {
            "label": "Was ich mache",
            "heading": "Saubere Architektur, modulares Design, <span class=\"text-gradient\">Wartbarkeit.</span>",
            "intro": "Nach diesen Prinzipien entwickle ich iOS-Apps.",
            "architectureTitle": "Architektur & Modularität",
            "architectureBody": "Früher habe ich mit MVVM und VIPER gearbeitet, heute meist mit The Composable Architecture (TCA) und dem Point‑Free-Ökosystem. Features trenne ich mit dem Swift Package Manager in eigene Module, Abhängigkeiten injiziere ich explizit. So bleibt der Code testbar und leicht zu ändern.",
            "frameworksTitle": "Framework-Kenntnisse",
            "frameworksBody": "SwiftUI nutze ich täglich, UIKit kenne ich aus großen Projekten. Dazu kommen die meisten iOS-Frameworks, von StoreKit, CloudKit und Core Data bis zu WidgetKit, MapKit und den Accessibility APIs. Für Legacy-Code arbeite ich auch in Objective-C.",
            "teamTitle": "Teamarbeit & Mentoring",
            "teamBody": "Ich habe Entwickler als Mentor begleitet und Vorträge zu iOS-Themen gehalten. Gearbeitet habe ich in großen internationalen Teams mit Mono- und Multi-Repo-Setups und in kleinen lokalen. Builds und Releases habe ich mit Xcode Cloud, Bitrise und Jenkins automatisiert.",
            "agenticTitle": "Agentic Coding",
            "agenticBody": "Ich arbeite vor allem mit Claude Code; Multi-Agent-Setups, Skills und MCP-Server gehören zu meinem Alltag. Weil sich hier alles schnell ändert, teste ich laufend neue Modelle und Tools. Meine native iOS-Erfahrung hilft mir, den „Slop-Layer“ fernzuhalten und KI-generierten Code wartbar zu halten."
        },
        "work": {
            "label": "Beruf",
            "heading": "<span class=\"text-gradient\">Wo ich gearbeitet habe.</span>",
            "present": "Heute",
            "years35": "~3,5 J.",
            "years65": "~6,5 J.",
            "year1": "~1 J.",
            "educationTitle": "Ausbildung",
            "educationDegree": "Master & Bachelor Multimedia Engineering, Hochschule Wismar",
            "educationDetails": "Mikroprozessortechnik, Bildverarbeitung, Computergrafik, Audio, Systemprogrammierung, Netzwerke, Anwendungsentwicklung."
        },
        "testimonials": {
            "label": "Was andere sagen",
            "heading": "Was andere <span class=\"text-gradient\">sagen.</span>",
            "footnote": "Weitere Rückmeldungen von Kolleginnen und Kollegen werden hier nach und nach ergänzt."
        },
        "projects": {
            "label": "Projekte",
            "heading": "Apps, die ich <span class=\"text-gradient\">in meiner Freizeit</span> gebaut habe.",
            "intro": "HabitBe, Pianoo, Gio+ und mehr.",
            "habitbeTagline": "Der Habit Tracker für Minimalisten.",
            "active": "Aktiv",
            "since": "seit",
            "habitbeDesc": "Ein einfacher wöchentlicher Habit Tracker ohne Zusatzfunktionen. Gebaut mit TCA, Core Data, CloudKit und SwiftUI.",
            "pianooTagline": "Akkorde. Tonleitern. Progressionen.",
            "pianooDesc": "Eine Musiktheorie-App für Akkorde, Tonleitern und Progressionen, gedacht fürs Songwriting und Üben.",
            "gioTagline": "Miss deine Beweglichkeit.",
            "gioDesc": "Gio+ misst mit der Kamera, wie weit sich Ellbogen, Knie oder Schulter beugen und strecken lassen, und zeigt, wie sich dein Bewegungsumfang entwickelt. Gebaut mit TCA, SQLiteData, Vision, WidgetKit, App Intents und SwiftUI.",
            "moreTitle": "Weitere Projekte",
            "jellyDesc": "Open-Source-Bibliothek für animierte View-Controller-Transitions in UIKit.",
            "openSource": "Open Source",
            "soundrocketDesc": "Mein erster App-Store-Release (2015), ein SoundCloud-Client, den ich eingestellt habe, nachdem SoundCloud die öffentliche API abgeschaltet hatte. Das Projekt ist inzwischen privat.",
            "inactive": "Inaktiv"
        },
        "blog": {
            "label": "Blog",
            "heading": "Artikel über <span class=\"text-gradient\">iOS-Entwicklung.</span>",
            "intro": "Früher habe ich Blogposts geschrieben, um Neues zu lernen. Seit es LLMs gibt, sind keine neuen mehr dazugekommen.",
            "more": "Mehr:"
        },
        "cta": {
            "heading": "Kontakt <span class=\"text-gradient\">aufnehmen</span>",
            "body": "Wenn Sie über iOS-Entwicklung oder meine Projekte sprechen möchten, schreiben Sie mir.",
            "button": "Kontakt aufnehmen"
        },
        "footer": {
            "tagline": "Mobile Application Engineer seit 2012",
            "privacy": "Datenschutz",
            "home": "Startseite",
            "sections": "Bereiche",
            "links": "Links",
            "legal": "Rechtliches"
        }
    }
};

    function get(obj, path) {
        return path.split('.').reduce((acc, key) => acc?.[key], obj);
    }

    function detectLocale() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (SUPPORTED.includes(stored)) return stored;
        } catch (_) {}

        const languages = navigator.languages?.length
            ? navigator.languages
            : [navigator.language];

        for (const lang of languages) {
            if (lang && lang.toLowerCase().startsWith('de')) return 'de';
        }
        return 'en';
    }

    function updateSwitchUI(lang) {
        document.querySelectorAll('[data-lang]').forEach((btn) => {
            const active = btn.dataset.lang === lang;
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            btn.classList.toggle('lang-btn-active', active);
        });
    }

    function applyTranslations(data, lang) {
        document.documentElement.lang = lang;

        const isPrivacyPage = document.body.dataset.page === 'privacy';
        document.title = isPrivacyPage ? data.meta.privacyTitle : data.meta.title;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const value = get(data, el.dataset.i18n);
            if (value != null) el.textContent = value;
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const value = get(data, el.dataset.i18nHtml);
            if (value != null) el.innerHTML = value;
        });

        document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
            el.dataset.i18nAttr.split(';').forEach((pair) => {
                const [attr, key] = pair.split(':').map((s) => s.trim());
                const value = get(data, key);
                if (value != null) el.setAttribute(attr, value);
            });
        });

        updateSwitchUI(lang);
    }

    function setLocale(lang) {
        if (!SUPPORTED.includes(lang)) return;
        const data = LOCALES[lang];
        if (!data) return;
        applyTranslations(data, lang);
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    }

    document.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-lang]');
        if (!btn) return;
        event.preventDefault();
        setLocale(btn.dataset.lang);
    });

    setLocale(detectLocale());
})();
