import secrets
from datetime import datetime
from flask import Flask, render_template

app = Flask(__name__)
app.secret_key = secrets.token_hex(16)

# Inject tahun sekarang ke semua template otomatis
@app.context_processor
def inject_year():
    return {"current_year": datetime.now().year}

# ---- Data Proyek (tambah/edit di sini) ----
projects = [
    {
        "name": "Data Sentiment Analysis",
        "description": "Melakukan sentiment analysis dari video YouTube berisi berita untuk mengidentifikasi sentimen positif, negatif, atau netral.",
        "technologies": ["Python", "Pandas", "Matplotlib", "NLP"],
        "demo_link": "#",
        "github_link": "#",
        "image": "https://placehold.co/600x400/124170/AAFFC7?text=Sentiment+Analysis",
        "status": "In Progress"
    },
    {
        "name": "WIP",
        "description": "Work In Progress",
        "technologies": ["WIP"],
        "demo_link": "#",
        "github_link": "#",
        "image": "https://placehold.co/600x400/215B63/AAFFC7?text=Coming+Soon",
        "status": "WIP"
    }
]

# ---- Data Sertifikasi (tambah/edit di sini) ----
certifications = [
    {
        "name": "Generative Artificial Intelligence",
        "issuer": "Institute for Data Innovation and Artificial Intelligence (IDEA-AI), Australia",
        "date": "November 21, 2025",
        "credential_id": "1577-3989-4939-5477",
        "image": "images/sertif.jpg",  # <----- sertif (relatif dari folder static)
        "verify_link": "#"
    }
]


@app.route("/")
def home():
    return render_template("home.html", active_page="home")


@app.route("/skills")
def skills():
    return render_template("skills.html", active_page="skills")


@app.route("/projects")
def projects_page():
    return render_template("projects.html", active_page="projects", projects=projects)


@app.route("/certifications")
def certifications_page():
    return render_template("certifications.html", active_page="certifications", certifications=certifications)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
