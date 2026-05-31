from fastapi import APIRouter, UploadFile, File, HTTPException

import pdfplumber
import tempfile
import os
import requests

router = APIRouter()

OLLAMA_URL = "http://localhost:11434/api/generate"


# ==========================================
# EXTRACT PDF TEXT
# ==========================================

def extract_pdf_text(pdf_path: str):

    full_text = ""

    with pdfplumber.open(pdf_path) as pdf:

        for page in pdf.pages:

            text = page.extract_text()

            if text:
                full_text += text + "\n"

    return full_text


# ==========================================
# GENERATE LLM SUMMARY
# ==========================================

def generate_summary(report_text: str):

    prompt = f"""
You are a maritime intelligence analyst.

Analyze the following maritime port report and generate a professional intelligence summary.

Include:

1. Executive Summary
2. Cargo Trends
3. Mumbai Port Activity
4. Economic Insights
5. Important Observations
6. Final Maritime Intelligence Assessment

REPORT:
{report_text[:12000]}
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": "gemma:2b",
            "prompt": prompt,
            "stream": False
        }
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=500,
            detail="Ollama processing failed"
        )

    data = response.json()

    return data.get("response", "No summary generated")


# ==========================================
# ANALYZE REPORT ROUTE
# ==========================================

@router.post("/analyze")

async def analyze_report(file: UploadFile = File(...)):

    if not file.filename.endswith(".pdf"):

        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    try:

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=".pdf"
        ) as temp_file:

            content = await file.read()

            temp_file.write(content)

            temp_pdf_path = temp_file.name

        extracted_text = extract_pdf_text(temp_pdf_path)

        summary = generate_summary(extracted_text)

        os.remove(temp_pdf_path)

        return {
            "success": True,
            "filename": file.filename,
            "summary": summary
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )