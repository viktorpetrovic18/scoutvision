import { useState } from "react";
import {
    Upload,
    Video,
    Activity,
    CheckCircle,
    AlertCircle,
    FileVideo,
    X
} from "lucide-react";

import api from "./services/api";
import type { MatchData } from "./types/match";

import "./index.css";

function App() {

    const [team, setTeam] = useState("");
    const [number, setNumber] = useState("");
    const [position, setPosition] = useState("");

    const [video, setVideo] = useState<File | null>(null);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleVideoChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "video/mp4",
            "video/quicktime",
            "video/x-msvideo"
        ];

        if (!allowedTypes.includes(file.type)) {
            setStatus("Please upload an MP4, MOV or AVI video.");
            return;
        }

        setVideo(file);
        setStatus("");
    };

    const handleSubmit = async (
        event: React.FormEvent
    ) => {

        event.preventDefault();

        if (!team || !number || !position || !video) {
            setStatus("Please complete all fields.");
            return;
        }

        setLoading(true);
        setStatus("Creating match...");

        try {

            const matchData: MatchData = {
                team,
                number: Number(number),
                position
            };

            // Step 1: Create match

            await api.post("/matches", matchData);

            setStatus("Match created. Uploading video...");

            // Step 2: Upload video

            const formData = new FormData();

            formData.append("video", video);

            await api.post("/videos/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

            setStatus("SUCCESS: Match and video uploaded!");

        } catch (error) {

            console.error(error);

            setStatus(
                "Something went wrong. Check your backend."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="app">

            <header className="header">

                <div className="logo">
                    <Activity size={26} />
                    <span>SCOUT<span className="accent">VISION</span></span>
                </div>

                <div className="system-status">
                    <span className="status-dot"></span>
                    SYSTEM ONLINE
                </div>

            </header>


            <main className="main-container">

                <section className="hero">

                    <div className="eyebrow">
                        FOOTBALL INTELLIGENCE PLATFORM
                    </div>

                    <h1>
                        Understand the game.
                        <br />
                        <span>Beyond what you see.</span>
                    </h1>

                    <p>
                        Upload your match footage and prepare it
                        for advanced football analysis.
                    </p>

                </section>


                <form onSubmit={handleSubmit}>

                    <section className="card">

                        <div className="section-heading">

                            <div className="section-icon">
                                <Activity size={20} />
                            </div>

                            <div>
                                <h2>Player Information</h2>
                                <p>Enter your player details.</p>
                            </div>

                        </div>


                        <div className="form-grid">

                            <div className="input-group">

                                <label>TEAM NAME</label>

                                <input
                                    type="text"
                                    placeholder="e.g. SC4"
                                    value={team}
                                    onChange={(e) =>
                                        setTeam(e.target.value)
                                    }
                                    required
                                />

                            </div>


                            <div className="input-group">

                                <label>PLAYER NUMBER</label>

                                <input
                                    type="number"
                                    placeholder="e.g. 2"
                                    min="1"
                                    max="99"
                                    value={number}
                                    onChange={(e) =>
                                        setNumber(e.target.value)
                                    }
                                    required
                                />

                            </div>


                            <div className="input-group full-width">

                                <label>PLAYER POSITION</label>

                                <select
                                    value={position}
                                    onChange={(e) =>
                                        setPosition(e.target.value)
                                    }
                                    required
                                >

                                    <option value="">
                                        Select your position
                                    </option>

                                    <option>Goalkeeper</option>
                                    <option>Center Back</option>
                                    <option>Right Back</option>
                                    <option>Left Back</option>
                                    <option>Defensive Midfielder</option>
                                    <option>Central Midfielder</option>
                                    <option>Attacking Midfielder</option>
                                    <option>Right Winger</option>
                                    <option>Left Winger</option>
                                    <option>Striker</option>

                                </select>

                            </div>

                        </div>

                    </section>


                    <section className="card">

                        <div className="section-heading">

                            <div className="section-icon">
                                <Video size={20} />
                            </div>

                            <div>
                                <h2>Match Footage</h2>
                                <p>Upload your football match recording.</p>
                            </div>

                        </div>


                        <label className="upload-area">

                            <input
                                type="file"
                                accept=".mp4,.mov,.avi"
                                onChange={handleVideoChange}
                                hidden
                            />

                            <div className="upload-icon">
                                <Upload size={28} />
                            </div>

                            <h3>Drop your video here</h3>

                            <p>
                                or <span>browse files</span>
                            </p>

                            <small>
                                Supported formats: MP4, MOV, AVI
                            </small>

                        </label>


                        {video && (

                            <div className="file-preview">

                                <FileVideo size={24} />

                                <div className="file-info">
                                    <strong>{video.name}</strong>
                                    <small>
                                        {(video.size / (1024 * 1024)).toFixed(2)} MB
                                    </small>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setVideo(null)}
                                >
                                    <X size={18} />
                                </button>

                            </div>

                        )}

                    </section>


                    <button
                        type="submit"
                        className="submit-button"
                        disabled={loading}
                    >

                        {loading ? (
                            "UPLOADING..."
                        ) : (
                            <>
                                ANALYZE MATCH
                                <Activity size={18} />
                            </>
                        )}

                    </button>


                    {status && (

                        <div className="status-message">

                            {status.includes("SUCCESS") ? (
                                <CheckCircle size={20} />
                            ) : (
                                <AlertCircle size={20} />
                            )}

                            {status}

                        </div>

                    )}

                </form>

            </main>


            <footer>
                SCOUTVISION © 2026 · FOOTBALL INTELLIGENCE
            </footer>

        </div>

    );
}

export default App;