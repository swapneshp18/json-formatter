import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Snackbar,
  Alert,
  Divider,
} from "@mui/material";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const formatJson = () => {
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      setOutput(formatted);
      setError("");
    } catch (err) {
      setError("Invalid JSON: " + err.message);
      setOutput("");
    }
  };

  const minifyJson = () => {
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError("");
    } catch (err) {
      setError("Invalid JSON: " + err.message);
      setOutput("");
    }
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
  };

  const downloadJson = () => {
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-[#E2E8F0] p-6 flex justify-center">
      <Card
        className="w-full max-w-6xl bg-[#0F172A] border border-[#1E293B] rounded-2xl shadow-xl"
        elevation={0}
      >
        <CardHeader
          title={
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              JSON Formatter
            </h2>
          }
        />

        <Divider className="border-[#1E293B]" />

        <CardContent className="space-y-8">
          {/* SIDE-BY-SIDE SECTION */}
          <div className="flex flex-col md:flex-row gap-6">
            {/* INPUT SECTION */}
            <div className="flex-1 flex flex-col">
              <p className="text-sm mb-2 text-[#A5B4FC] font-medium">
                Input JSON
              </p>

              <TextField
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste JSON here..."
                multiline
                minRows={18}
                fullWidth
                InputProps={{
                  style: {
                    background: "#0B1120",
                    color: "#E2E8F0",
                    fontFamily: "monospace",
                    borderRadius: "10px",
                    height: "100%",
                  },
                }}
              />
            </div>

            {/* OUTPUT SECTION */}
            <div className="flex-1 flex flex-col">
              <p className="text-sm mb-2 text-[#34D399] font-medium">
                Formatted JSON
              </p>

              <TextField
                value={output}
                placeholder="Formatted JSON appears here..."
                multiline
                minRows={18}
                fullWidth
                InputProps={{
                  readOnly: true,
                  style: {
                    background: "#0B1120",
                    color: "#A5F3FC",
                    fontFamily: "monospace",
                    whiteSpace: "pre",
                    borderRadius: "10px",
                    height: "100%",
                  },
                }}
              />
            </div>
          </div>

          {/* ERROR ALERT */}
          {error && (
            <Alert severity="error" className="bg-red-900/40 text-red-200">
              {error}
            </Alert>
          )}

          {/* BUTTON ROW */}
          <div className="flex flex-wrap gap-4">
            <Button
              variant="contained"
              onClick={formatJson}
              sx={{
                backgroundColor: "#6366F1",
                ":hover": { backgroundColor: "#4F46E5" },
                px: 3,
                py: 1.2,
                borderRadius: "10px",
              }}
            >
              Format JSON
            </Button>

            <Button
              variant="outlined"
              onClick={minifyJson}
              sx={{
                color: "#38BDF8",
                borderColor: "#38BDF8",
                ":hover": { borderColor: "#0EA5E9", color: "#0EA5E9" },
                px: 3,
                py: 1.2,
                borderRadius: "10px",
              }}
            >
              Minify JSON
            </Button>

            <Button
              variant="contained"
              disabled={!output}
              onClick={copyOutput}
              sx={{
                backgroundColor: "#334155",
                ":hover": { backgroundColor: "#475569" },
                px: 3,
                py: 1.2,
                borderRadius: "10px",
              }}
            >
              Copy
            </Button>

            <Button
              variant="contained"
              disabled={!output}
              onClick={downloadJson}
              sx={{
                backgroundColor: "#0EA5E9",
                ":hover": { backgroundColor: "#0284C7" },
                px: 3,
                py: 1.2,
                borderRadius: "10px",
              }}
            >
              Download
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* COPY SNACKBAR */}
      <Snackbar
        open={copied}
        autoHideDuration={1500}
        onClose={() => setCopied(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          sx={{ background: "#065F46", color: "#D1FAE5" }}
        >
          Copied!
        </Alert>
      </Snackbar>
    </div>
  );
}
