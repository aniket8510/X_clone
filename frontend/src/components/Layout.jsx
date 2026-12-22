import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';

const Layout = ({children}) => {
    return (
        <div className="app-layout">
            <LeftSidebar/>
            <main className="center-feed">{children}</main>
            <RightSidebar/>
        </div>
    );
};

export default Layout;