// File utility functions for downloads and exports

type CsvRow = Record<string, unknown>;

export const downloadCSV = (data: CsvRow[], filename: string) => {
  if (!data.length) {
    console.warn("No data to export");
    return;
  }

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(","),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header];
          const text = value === null || value === undefined ? "" : String(value);
          return /[",\r\n]/.test(text)
            ? `"${text.replace(/"/g, '""')}"`
            : text;
        })
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};

export const downloadPDF = (content: string, filename: string) => {
  // This helper creates an HTML download, not a PDF file.
  const documentContent = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>${filename}</title>
      </head>
      <body>
        <h1>${filename}</h1>
        <p>Generated on: ${new Date().toLocaleDateString()}</p>
        <main>${content}</main>
      </body>
    </html>
  `;

  const blob = new Blob([documentContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const handleFileUpload = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        resolve(result);
      } else {
        reject(new Error("The selected file could not be read as text data."));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
};

export const downloadMockFile = (
  filename: string,
  content: string = "Mock file content"
) => {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (
  password: string
): {
  isValid: boolean;
  strength: "weak" | "medium" | "strong";
  issues: string[];
} => {
  const issues: string[] = [];
  let score = 0;

  if (password.length < 8) {
    issues.push("At least 8 characters");
  } else {
    score += 1;
  }

  if (!/[A-Z]/.test(password)) {
    issues.push("One uppercase letter");
  } else {
    score += 1;
  }

  if (!/[a-z]/.test(password)) {
    issues.push("One lowercase letter");
  } else {
    score += 1;
  }

  if (!/\d/.test(password)) {
    issues.push("One number");
  } else {
    score += 1;
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    issues.push("One special character");
  } else {
    score += 1;
  }

  let strength: "weak" | "medium" | "strong";
  if (score < 3) strength = "weak";
  else if (score < 5) strength = "medium";
  else strength = "strong";

  return {
    isValid: issues.length === 0,
    strength,
    issues,
  };
};
