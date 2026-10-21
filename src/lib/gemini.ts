export async function analyzeRisk(data: {
  drug: string;
  hlaAlleles: string[];
  microbiomeProfile: {
    faecalibacterium: number;
    bifidobacterium: number;
  };
  cancerType: string;
  age: number;
  gender: string;
  priorSurgery: boolean;
  tumorGrade: string;
  charlsonScore: number;
}) {
  try {
    const response = await fetch("/api/analyze-risk", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error communicating with security backend proxy:", error);
    throw error;
  }
}
