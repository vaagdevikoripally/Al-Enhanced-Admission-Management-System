from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "Project_Documentation.docx"


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_cell_margins(cell, top=80, start=120, bottom=80, end=120):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for margin, value in {"top": top, "start": start, "bottom": bottom, "end": end}.items():
        node = tc_mar.find(qn(f"w:{margin}"))
        if node is None:
            node = OxmlElement(f"w:{margin}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_table_width(table, widths):
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    for row in table.rows:
        for idx, width in enumerate(widths):
            row.cells[idx].width = Inches(width)
            row.cells[idx].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            set_cell_margins(row.cells[idx])


def configure_document(doc):
    section = doc.sections[0]
    section.top_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1)
    section.right_margin = Inches(1)
    section.header_distance = Inches(0.492)
    section.footer_distance = Inches(0.492)

    styles = doc.styles
    normal = styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.1

    for style_name, size, color, before, after in [
        ("Heading 1", 16, "2E74B5", 16, 8),
        ("Heading 2", 13, "2E74B5", 12, 6),
        ("Heading 3", 12, "1F4D78", 8, 4),
    ]:
        style = styles[style_name]
        style.font.name = "Calibri"
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor.from_string(color)
        style.paragraph_format.space_before = Pt(before)
        style.paragraph_format.space_after = Pt(after)

    footer = section.footer.paragraphs[0]
    footer.text = "AI-Enhanced Admission Management System"
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    footer.runs[0].font.size = Pt(9)
    footer.runs[0].font.color.rgb = RGBColor(100, 116, 139)


def add_title(doc):
    paragraph = doc.add_paragraph()
    paragraph.paragraph_format.space_after = Pt(4)
    run = paragraph.add_run("AI-Enhanced Admission Management System")
    run.bold = True
    run.font.name = "Calibri"
    run.font.size = Pt(22)
    run.font.color.rgb = RGBColor.from_string("0B2545")

    subtitle = doc.add_paragraph()
    subtitle.paragraph_format.space_after = Pt(14)
    run = subtitle.add_run("Project Documentation")
    run.font.name = "Calibri"
    run.font.size = Pt(12)
    run.font.color.rgb = RGBColor(80, 95, 115)


def add_bullets(doc, items):
    for item in items:
        paragraph = doc.add_paragraph(style="List Bullet")
        paragraph.paragraph_format.space_after = Pt(4)
        paragraph.add_run(item)


def add_table(doc, headers, rows, widths):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    header_cells = table.rows[0].cells
    for idx, header in enumerate(headers):
        header_cells[idx].text = header
        set_cell_shading(header_cells[idx], "F2F4F7")
        for paragraph in header_cells[idx].paragraphs:
            for run in paragraph.runs:
                run.bold = True
    for row in rows:
        cells = table.add_row().cells
        for idx, value in enumerate(row):
            cells[idx].text = value
    set_table_width(table, widths)
    doc.add_paragraph()
    return table


def build():
    doc = Document()
    configure_document(doc)
    add_title(doc)

    doc.add_heading("Problem Statement", level=1)
    doc.add_paragraph(
        "Educational institutions need a structured admission management system that can collect student "
        "applications, review applicant details and documents, track admission status, and generate useful "
        "reports for admission officers. This project enhances that workflow with Machine Learning for "
        "eligibility prediction and Generative AI for applicant evaluation summaries."
    )

    doc.add_heading("Objectives", level=1)
    add_bullets(
        doc,
        [
            "Build a full-stack admission management application.",
            "Apply Logistic Regression for admission eligibility prediction.",
            "Generate applicant evaluation summaries and recommendation reports.",
            "Support student registration, admission form submission, status tracking, and admin approval or rejection.",
        ],
    )

    doc.add_heading("Approach", level=1)
    doc.add_paragraph(
        "The application is organized into frontend, backend, and ML modules. Students submit academic details "
        "through the React dashboard. The Flask backend validates and stores application records, sends the "
        "required features to the trained Logistic Regression model, stores the prediction and probability score, "
        "and generates a recommendation report. Admission officers review applications from the admin dashboard "
        "and update final workflow status."
    )

    doc.add_heading("System Architecture", level=1)
    add_table(
        doc,
        ["Layer", "Responsibility", "Main Files"],
        [
            ["Frontend", "Student and admin dashboards, forms, status tracking, ML and AI result views.", "Frontend/src/pages/*.jsx"],
            ["Backend", "REST APIs, authentication, SQLite persistence, ML inference, GenAI report generation.", "Backend/app.py"],
            ["Machine Learning", "Dataset preparation, preprocessing, Logistic Regression training, model evaluation.", "ML/train_model.py, ML/train_model.ipynb"],
            ["Data", "Application records, user accounts, generated dataset, saved trained model.", "Backend/*.sqlite, ML/*.csv, ML/*.pkl"],
        ],
        [1.35, 3.65, 1.5],
    )

    doc.add_heading("System Modules", level=1)
    add_table(
        doc,
        ["Module", "Implemented Functionality"],
        [
            ["Student Registration and Login", "Student account creation, login, and dashboard routing."],
            ["Admin Login", "Admission officer access with default admin account."],
            ["Application Submission", "Course selection, academic marks, attendance, category, extracurriculars, and document filename tracking."],
            ["Status Tracking", "Student view of pending, approved, and rejected application states."],
            ["ML Eligibility Prediction", "Logistic Regression predicts Eligible or Not Eligible and displays probability score."],
            ["Generative AI Report", "Gemini API report generation when configured, with dynamic local fallback for offline demo mode."],
            ["Reports and Analytics", "Admin summary metrics, course distribution, model score view, and workflow actions."],
        ],
        [2.2, 4.3],
    )

    doc.add_heading("Machine Learning Implementation", level=1)
    doc.add_paragraph("Task: Admission Eligibility Prediction")
    doc.add_paragraph("Algorithm: Logistic Regression")
    add_bullets(
        doc,
        [
            "Input features: academic GPA, entrance score, attendance percentage, previous performance, category eligibility, and extracurricular achievements.",
            "Preprocessing: numeric scaling with StandardScaler inside a scikit-learn Pipeline.",
            "Evaluation: accuracy, precision, recall, and classification report are saved in ML/model_metrics.json.",
            "Model artifact: ML/logistic_model.pkl is loaded by the Flask backend for inference.",
        ],
    )

    doc.add_heading("Generative AI Implementation", level=1)
    doc.add_paragraph(
        "The backend can call the Gemini API when GEMINI_API_KEY is available. The generated report includes "
        "applicant strengths, concerns, probability score, risk level, and recommendation. If no API key is set, "
        "the system still generates a dynamic applicant-specific report locally, which keeps the demo functional."
    )

    doc.add_heading("Tools Used", level=1)
    add_table(
        doc,
        ["Category", "Tools"],
        [
            ["Frontend", "React, Vite, Tailwind CSS, Lucide React"],
            ["Backend", "Python, Flask, Flask-CORS, SQLite"],
            ["Machine Learning", "pandas, NumPy, scikit-learn, joblib"],
            ["Generative AI", "Google Gemini API integration with local fallback"],
            ["Documentation", "README.md and Word project documentation"],
        ],
        [2.0, 4.5],
    )

    doc.add_heading("Setup and Run Instructions", level=1)
    doc.add_heading("Backend", level=2)
    add_bullets(doc, ["cd Backend", "pip install -r requirements.txt", "python app.py"])
    doc.add_heading("Frontend", level=2)
    add_bullets(doc, ["cd Frontend", "npm install", "npm run dev"])
    doc.add_heading("Retrain ML Model", level=2)
    add_bullets(doc, ["python ML/train_model.py"])

    doc.add_heading("Default Admin Account", level=1)
    add_table(
        doc,
        ["Field", "Value"],
        [["Email", "admin@university.edu"], ["Password", "admin123"]],
        [1.8, 4.7],
    )

    doc.add_heading("Expected Outcome", level=1)
    add_bullets(
        doc,
        [
            "A functional real-world admission management system.",
            "Integrated Logistic Regression admission eligibility prediction.",
            "Applicant-specific AI evaluation and recommendation reports.",
            "Clean folder structure and runnable full-stack source code.",
        ],
    )

    doc.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    build()
