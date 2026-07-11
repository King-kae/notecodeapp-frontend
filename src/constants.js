export const DEFAULT_HTML = `<html>
<head>
<title>HTML Sample</title>
<meta http-equiv="X-UA-Compatible" content="IE=edge" />
<style type="text/css">
h1 {
  color: #cca3a3;
}
</style>
<script type="text/javascript">
alert("I am a sample... visit devChallengs.io for more projects");
</script>
</head>
<body>
<h1>Heading No.1</h1>
<input disabled type="button" value="Click me" />
</body>
</html>
`;

export const LANGUAGES = [
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "json", label: "JSON" },
  { value: "python", label: "Python" },
  { value: "cpp", label: "C++" },
  { value: "markdown", label: "Markdown" },
];

export const THEMES = [
  { value: "vs-dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "hc-black", label: "High Contrast" },
];
