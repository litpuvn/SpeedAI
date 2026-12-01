/**
 * Team's Work (projects) data
 *
 * To add a new project, copy one block below and edit it:
 *   - id: unique, no spaces (e.g. 'proj-7')
 *   - title: shown on the card and modal header
 *   - video: link played in the modal. Supports YouTube, Panopto
 *     (Viewer.aspx links are converted to the embeddable player), Vimeo and
 *     direct media files (.mp4, .webm, ...). Leave empty to show the image.
 *   - image: path to the card image (put files in assets/images/projects/)
 *   - shortDesc: one-line summary on the card
 *   - fullContent: HTML — only the first section (Project Overview) is shown,
 *     directly under the video
 */
window.PROJECTS = [
    {
        id: 'proj-3',
        title: 'Gemini for class discussion',
        image: 'assets/images/cards-thumbnail.png',
        video: 'https://louisville.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=e8e73f64-79e5-486a-9ae6-b512001dceb2',
        fullContent: `
            <h3>Project Overview</h3>
            <p>Use of Gemini for class discussion.</p>
        `
    },
    {
        id: 'proj-4',
        title: 'Gemini for data analytics and modeling',
        image: 'assets/images/cards-thumbnail.png',
        video: 'https://louisville.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=181452b9-d873-434b-b601-b512001d8481',
        fullContent: `
            <h3>Project Overview</h3>
            <p>Use of Gemini for data analytics and modeling.</p>
        `
    },
    {
        id: 'proj-5',
        title: 'How to use Github Copilot in Visual Studio to write, understand, and fix code',
        video: 'https://louisville.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=4593c55d-14e9-4702-9106-b51300326f37',
        image: 'assets/images/cards-thumbnail.png',
        fullContent: `
            <h3>Project Overview</h3>
            <p>How to use Github Copilot in Visual Studio to write, understand, and fix code.</p>
        `
    },
    {
        id: 'proj-1',
        title: 'Designing AI-Resistant Assessments',
        video: 'https://louisville.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=78eb0e7c-db0a-41b7-8992-b4c700f3fff7',
        image: 'assets/images/projects/proj-1.jpg',
        shortDesc: 'Designing AI-Resistant Assessments',
        fullContent: `
            <h3>Project Overview</h3>
            <p>This project develops a comprehensive perception system for autonomous vehicles, combining LiDAR, radar, and camera data fusion for robust object detection and tracking in diverse weather conditions.</p>
            <h3>Technical Approach</h3>
            <ul>
                <li>Multi-sensor fusion using Kalman filtering and deep learning</li>
                <li>Real-time processing on embedded NVIDIA Orin platform</li>
                <li>Adverse weather simulation and testing framework</li>
                <li>Integration with ROS 2 and Autoware.Auto stack</li>
            </ul>
            <h3>Team</h3>
            <p>Dr. Mehmed Kantardzic (PI), 3 PhD students, 2 MS students, industry partner: Ford Motor Company</p>
            <h3>Status</h3>
            <p>Phase 2: Field testing on Louisville test track. Targeting SAE Level 4 demonstration by Q4 2026.</p>
            <h3>Funding</h3>
            <p>NSF CPS Grant ($1.2M), Ford Motor Company ($400K), KY EPSCoR ($150K)</p>
        `
    },
    {
        id: 'proj-2',
        title: 'NotebookLM: Creating a Custom G-AI for your Class',
        video: 'https://louisville.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=bd2633d5-3e28-428e-b577-b4c700eca4f2',
        image: 'assets/images/projects/proj-2.jpg',
        shortDesc: 'NotebookLM: Creating a Custom G-AI for your Class',
        fullContent: `
            <h3>Project Overview</h3>
            <p>Development of novel machine learning algorithms for detecting zero-day attacks and advanced persistent threats in enterprise networks using unsupervised and semi-supervised learning techniques.</p>
            <h3>Technical Approach</h3>
            <ul>
                <li>Graph neural networks for modeling network behavior</li>
                <li>Federated learning for privacy-preserving threat intelligence sharing</li>
                <li>Explainable AI for analyst-friendly alert triage</li>
                <li>Integration with SIEM platforms (Splunk, Elastic)</li>
            </ul>
            <h3>Team</h3>
            <p>Dr. Adel Elmaghraby (PI), 4 PhD students, collaboration with UofL Digital Transformation Center</p>
            <h3>Status</h3>
            <p>Deployed in pilot at two healthcare systems. 94% detection rate for novel threats with &lt;1% false positive rate.</p>
            <h3>Publications</h3>
            <p>3 papers at IEEE S&P 2025, 2 at USENIX Security 2024</p>
        `
    }
];
