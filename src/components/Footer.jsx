import "./Footer.css";

const categories = [
  {
    title: "Government exams",
    links: ["SSC", "UPSC", "Banking", "Railways"],
  },
  {
    title: "Entrance exams",
    links: ["GATE", "JEE", "NEET", "CUET", "CAT"],
  },
  {
    title: "Other exams",
    links: ["UGC NET", "CTET", "NDA", "CA", "CSEET"],
  },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-categories">
        {categories.map(group => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map(link => (
              <a href={`#${link.toLowerCase().replaceAll(" ", "-")}`} key={link}>
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <span>© 2026 TestMeMan. All rights reserved.</span>
        <span>Your preparation, one step at a time.</span>
      </div>
    </footer>
  );
}

export default Footer;