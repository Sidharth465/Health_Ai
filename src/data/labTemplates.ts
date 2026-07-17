export interface LabTemplate {
  id: string;
  name: string;
  description: string;
  text: string;
}

export const LAB_TEMPLATES: LabTemplate[] = [
  {
    id: "cbc_anemia",
    name: "CBC (Anemia Signatures)",
    description: "Low iron/hemoglobin indicator report",
    text: `PATIENT DEMOGRAPHICS & CLINICAL DATA
Patient Name: Jane Doe
Age: 32 | Gender: Female
Date of Report: July 12, 2026
------------------------------------------------------------
COMPLETE BLOOD COUNT (CBC) WITH DIFFERENTIAL
------------------------------------------------------------
PARAMETER             VALUE      UNIT      REFERENCE RANGE   STATUS
Hemoglobin            10.8       g/dL      12.0 - 16.0       LOW
Red Blood Cells (RBC) 3.8        M/uL      4.0 - 5.2         LOW
Hematocrit            33.1       %         36.0 - 46.0       LOW
MCV (Mean Corp. Vol)  78.2       fL        80.0 - 100.0      LOW
MCH                   25.3       pg        27.0 - 33.0       LOW
White Blood Cells     6.5        K/uL      4.0 - 11.0        NORMAL
Platelets             245        K/uL      150 - 450         NORMAL
Neutrophils           58         %         40 - 75           NORMAL
Lymphocytes           32         %         20 - 45           NORMAL
Monocytes             7          %         2 - 10            NORMAL
Eosinophils           2.5        %         1 - 6             NORMAL
Basophils             0.5        %         0 - 2             NORMAL
------------------------------------------------------------
Clinical Notes: Microcytic hypochromic cells observed. Suggestive of early stage iron deficiency anemia. Clinical correlation recommended.`,
  },
  {
    id: "lipid_cardio",
    name: "Lipid Profile (High Cholesterol)",
    description: "Elevated lipids & cardiovascular stress signature",
    text: `PATIENT DEMOGRAPHICS & CLINICAL DATA
Patient Name: John Smith
Age: 48 | Gender: Male
Date of Report: June 28, 2026
------------------------------------------------------------
LIPID PANEL (LIVER METABOLISM & CARDIOVASCULAR HEALTH)
------------------------------------------------------------
PARAMETER             VALUE      UNIT      REFERENCE RANGE   STATUS
Total Cholesterol     245        mg/dL     125 - 200         HIGH
Triglycerides         185        mg/dL     < 150             HIGH
HDL Cholesterol (Good)38         mg/dL     > 40              LOW
LDL Cholesterol (Bad) 165        mg/dL     < 100             HIGH
VLDL Cholesterol      42         mg/dL     5 - 30            HIGH
Non-HDL Cholesterol   207        mg/dL     < 130             HIGH
TC/HDL Ratio          6.4        ratio     < 5.0             HIGH
------------------------------------------------------------
Clinical Notes: Patient displays moderate to high hypercholesterolemia and hypertriglyceridemia. Actionable lifestyle, exercise, and cardiac dietary counseling suggested.`,
  },
  {
    id: "thyroid_hypo",
    name: "Thyroid Panel (TSH Stress)",
    description: "Subclinical Hypothyroidism thyroid report",
    text: `PATIENT DEMOGRAPHICS & CLINICAL DATA
Patient Name: Sarah Jenkins
Age: 39 | Gender: Female
Date of Report: May 19, 2026
------------------------------------------------------------
THYROID FUNCTION PROFILE (T3, T4, TSH)
------------------------------------------------------------
PARAMETER             VALUE      UNIT      REFERENCE RANGE   STATUS
TSH (Thyroid Stim.)   5.85       uIU/mL    0.45 - 4.50       HIGH
Free T4 (Thyroxine)   1.02       ng/dL     0.82 - 1.77       NORMAL
Free T3 (Triiodothyr.)2.45       pg/mL     2.00 - 4.40       NORMAL
Total T4              6.2        ug/dL     4.5 - 12.0        NORMAL
Total T3              88         ng/dL     80 - 200          NORMAL
------------------------------------------------------------
Clinical Notes: Mildly elevated TSH with normal free thyroid hormone levels. This profile is consistent with Subclinical Hypothyroidism. Please monitor and repeat in 3-6 months.`,
  },
  {
    id: "lft_fatty_liver",
    name: "Liver Function Test (Hepatic Stress)",
    description: "Elevated liver enzymes & metabolic congestion",
    text: `PATIENT DEMOGRAPHICS & CLINICAL DATA
Patient Name: Robert Lee
Age: 42 | Gender: Male
Date of Report: June 15, 2026
------------------------------------------------------------
LIVER FUNCTION PANEL (HEPATIC METABOLISM)
------------------------------------------------------------
PARAMETER             VALUE      UNIT      REFERENCE RANGE   STATUS
ALT (SGPT)            68         U/L       7 - 56            HIGH
AST (SGOT)            54         U/L       8 - 48            HIGH
Alkaline Phosphatase  108        U/L       44 - 147          NORMAL
GGTP                  52         U/L       8 - 61            NORMAL
Total Bilirubin       1.0        mg/dL     0.2 - 1.2         NORMAL
Direct Bilirubin      0.25       mg/dL     < 0.30            NORMAL
Total Protein         7.2        g/dL      6.4 - 8.3         NORMAL
Albumin               4.3        g/dL      3.5 - 5.0         NORMAL
Globulin              2.9        g/dL      2.3 - 3.4         NORMAL
A/G Ratio             1.48       ratio     1.10 - 2.50       NORMAL
------------------------------------------------------------
Clinical Notes: Mild elevation in transaminases (ALT, AST) with normal excretory markers. May indicate metabolic stress, fatty liver changes, or medication interaction.`,
  }
];
