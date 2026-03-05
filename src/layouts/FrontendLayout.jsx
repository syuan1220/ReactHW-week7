import { Link, Outlet } from "react-router-dom";

function FrontendLayout() {
  return (
    <>
      <header>
        <ul className="nav bg-secondary mb-5 p-1 align-items-center justify-content-center fs-5">
          <li className="nav-item ">
            <Link className="nav-link text-white" to="/">
              首頁
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/product">
              產品列表
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/cart">
              購物車
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/checkout">
              結帳
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/login">
              登入
            </Link>
          </li>
        </ul>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="bg-secondary text-white text-center p-5 mt-5">
          <p className="mb-0">© 2026 六角學院. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default FrontendLayout;
