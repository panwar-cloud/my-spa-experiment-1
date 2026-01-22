export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {year} CU AIML - Experiment 1</p>
      <p>Built with React | Deployed with Git</p>
    </footer>
  );
}
