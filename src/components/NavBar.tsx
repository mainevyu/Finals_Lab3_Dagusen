import { HashLink } from 'react-router-hash-link'; 

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom fixed-top">
      <div className="container-fluid">
        <HashLink smooth to="/#home" className="navbar-brand brand">
          City Reporter
        </HashLink>

        <div className="ms-auto nav-links" style={{ display: 'flex', gap: '20px' }}>
          <HashLink smooth to="/#home" className="nav-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            Home
          </HashLink>
          <HashLink smooth to="/#report" className="nav-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            Report Issue
          </HashLink>
          <HashLink smooth to="/#list" className="nav-item" style={{ textDecoration: 'none', color: 'inherit' }}>
            Issues
          </HashLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
