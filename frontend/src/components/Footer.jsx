const Footer = () => {
  return (
    <footer
      style={{
        marginTop: "40px",
        padding: "20px",
        textAlign: "center",
        backgroundColor: "#1976d2",
        color: "white",
      }}
    >
      <p>© {new Date().getFullYear()} NGO Connect. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
