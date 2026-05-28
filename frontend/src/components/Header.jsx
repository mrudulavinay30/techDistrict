import { useState } from 'react';
import { Layout, Input, Badge, Dropdown, Menu, Button, Modal, Drawer } from 'antd';
import {
    SearchOutlined,
    ShoppingCartOutlined,
    MenuOutlined,
    EnvironmentOutlined,
    DownOutlined
} from '@ant-design/icons';
import { Link, useNavigate, useSearchParams, useLocation as useRouteLocation } from 'react-router-dom';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import { useLocation as useAppLocation } from '../context/LocationContext';

const { Header } = Layout;

const AmazonHeader = () => {
    const navigate = useNavigate();
    const routeLocation = useRouteLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchParams] = useSearchParams();
    const currentCategory = searchParams.get('category') || '';
    const { cartItems } = useCartStore();
    const { user, logout } = useAuthStore();
    const { location: appLocation, updateLocation } = useAppLocation();
    const [locationModalVisible, setLocationModalVisible] = useState(false);
    const [drawerVisible, setDrawerVisible] = useState(false);

    const handleSearch = (value) => {
        if (value.trim()) {
            navigate(`/?keyword=${value}`);
        }
    };

    const handleCitySelect = (city) => {
        updateLocation({ city, country: 'India' });
        setLocationModalVisible(false);
    };

    const cities = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'];

    const categoryItems = [
        { key: 'all', label: <Link to="/">All Products</Link> },
        { key: 'Computers & Laptops', label: <Link to="/?category=Computers %26 Laptops">Computers & Laptops</Link> },
        { key: 'Computer Accessories', label: <Link to="/?category=Computer Accessories">Computer Accessories</Link> },
        { key: 'Audio', label: <Link to="/?category=Audio">Audio</Link> },
        { key: 'Monitors & Displays', label: <Link to="/?category=Monitors %26 Displays">Monitors & Displays</Link> },
        { key: 'Gaming', label: <Link to="/?category=Gaming">Gaming</Link> },
        { key: 'Storage Devices', label: <Link to="/?category=Storage Devices">Storage Devices</Link> },
        { key: 'Smart Home', label: <Link to="/?category=Smart Home">Smart Home</Link> },
        { key: 'Wearables', label: <Link to="/?category=Wearables">Wearables</Link> },
        { key: 'Cameras & Photography', label: <Link to="/?category=Cameras %26 Photography">Cameras & Photography</Link> },
        { key: 'Mobile Accessories', label: <Link to="/?category=Mobile Accessories">Mobile Accessories</Link> },
        { key: 'Office Electronics', label: <Link to="/?category=Office Electronics">Office Electronics</Link> },
    ];

    const userItems = user ? [
        { key: 'profile', label: <Link to="/profile">Your Account</Link> },
        { key: 'orders', label: <Link to="/orders">Your Orders</Link> },
        { type: 'divider' },
        { key: 'logout', label: 'Sign Out', onClick: logout },
    ] : [
        { key: 'login', label: <Link to="/login">Sign In</Link> },
        { key: 'register', label: <Link to="/register">Create Account</Link> },
    ];

    const isPathActive = (path) => {
        const currentPath = routeLocation.pathname.replace(/\/$/, '') || '/';
        const targetPath = path.replace(/\/$/, '') || '/';
        return currentPath === targetPath;
    };

    return (
        <>
            <Header style={{ background: 'var(--bg-navbar)', height: 'auto', minHeight: '80px', padding: '16px 0', borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div className="container flex-between gap-24">
                    {/* Left: Logo & Location */}
                    <div className="flex-start gap-24">
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', gap: '8px' }}>
                            <svg width="32" height="32" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="28" height="28" rx="7" fill="#F5C518"/>
                                <path d="M8 14.5L12 9L16 14.5" stroke="#0B0C0F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M12 9V20" stroke="#0B0C0F" strokeWidth="2.2" strokeLinecap="round"/>
                                <path d="M17 14L20 19" stroke="#0B0C0F" strokeWidth="2.2" strokeLinecap="round"/>
                                <circle cx="20" cy="12" r="2" fill="#0B0C0F"/>
                            </svg>
                            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                                    <span style={{ fontSize: '22px', fontWeight: '900', color: '#fff', letterSpacing: '-1px' }}>Tech</span>
                                    <span style={{ fontSize: '22px', fontWeight: '900', color: '#F5C518', letterSpacing: '-1px' }}>District</span>
                                </div>
                                <span style={{ fontSize: '9px', fontWeight: '800', color: '#6B7280', letterSpacing: '2.5px' }}>TECH STORE</span>
                            </div>
                        </Link>

                        <div className="hide-on-mobile" onClick={() => setLocationModalVisible(true)} style={{ color: '#fff', cursor: 'pointer', padding: '8px 12px', borderRadius: '8px', transition: 'all 0.3s', border: '1px solid transparent', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center', flexShrink: 0, minWidth: '140px', whiteSpace: 'nowrap' }} onMouseEnter={(e) => e.currentTarget.style.border = '1px solid #24272F'} onMouseLeave={(e) => e.currentTarget.style.border = '1px solid transparent'}>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.2' }}><EnvironmentOutlined /> Deliver to</div>
                            <div style={{ fontWeight: '700', fontSize: '14px', color: '#fff', lineHeight: '1.2' }}>{appLocation.city}, {appLocation.country}</div>
                        </div>
                    </div>

                    {/* Center: Search Bar */}
                    <div className="hide-on-tablet" style={{ flex: 1, maxWidth: '600px' }}>
                        <Input.Search placeholder="Search TechDistrict..." size="large" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onSearch={handleSearch} style={{ width: '100%' }} prefix={<SearchOutlined style={{ color: 'var(--text-muted)' }}/>} />
                    </div>

                    {/* Right: Account, Orders, Cart, Hamburger */}
                    <div className="flex-end gap-16">
                        <Dropdown menu={{ items: userItems }} trigger={['click']} destroyPopupOnHide>
                            <div className="hide-on-mobile" style={{ color: '#fff', cursor: 'pointer', padding: '8px 12px', borderRadius: '8px', transition: 'all 0.3s', border: '1px solid transparent', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} onMouseEnter={(e) => e.currentTarget.style.border = '1px solid #24272F'} onMouseLeave={(e) => e.currentTarget.style.border = '1px solid transparent'}>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.2' }}>Hello, {user ? user.username : 'Sign in'}</div>
                                <div style={{ fontWeight: '700', fontSize: '14px', color: '#fff', lineHeight: '1.2' }}>Account & Lists <DownOutlined style={{ fontSize: '10px', marginLeft: '4px' }} /></div>
                            </div>
                        </Dropdown>

                        <Link to="/orders" className="hide-on-tablet" style={{ color: '#fff', padding: '8px 12px', borderRadius: '8px', transition: 'all 0.3s', border: '1px solid transparent', textDecoration: 'none', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} onMouseEnter={(e) => e.currentTarget.style.border = '1px solid #24272F'} onMouseLeave={(e) => e.currentTarget.style.border = '1px solid transparent'}>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.2' }}>Returns</div>
                            <div style={{ fontWeight: '700', fontSize: '14px', color: '#fff', lineHeight: '1.2' }}>& Orders</div>
                        </Link>

                        <Link to="/cart" style={{ color: '#fff', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', borderRadius: '8px', transition: 'all 0.3s', border: '1px solid transparent', backgroundColor: 'rgba(245,197,24,0.05)' }} onMouseEnter={(e) => e.currentTarget.style.border = '1px solid rgba(245,197,24,0.3)'} onMouseLeave={(e) => e.currentTarget.style.border = '1px solid transparent'}>
                            <Badge count={cartItems.length} style={{ backgroundColor: '#F5C518', color: '#000', fontWeight: '800' }}>
                                <ShoppingCartOutlined style={{ fontSize: '28px', color: '#F5C518' }} />
                            </Badge>
                            <span className="hide-on-mobile" style={{ fontWeight: '700', fontSize: '15px', paddingTop: '4px' }}>Cart</span>
                        </Link>
                        
                        <Button className="mobile-only" type="text" style={{ padding: '0 8px' }} onClick={() => setDrawerVisible(true)}>
                            <MenuOutlined style={{ fontSize: '24px', color: '#fff' }} />
                        </Button>
                    </div>
                </div>

                {/* Mobile Search - Visible only on mobile/tablet */}
                <div className="container mobile-only mt-8">
                     <Input.Search placeholder="Search TechDistrict..." size="large" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onSearch={handleSearch} style={{ width: '100%' }} prefix={<SearchOutlined />} />
                </div>
            </Header>

            {/* Bottom Nav Bar */}
            <div style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
                <div className="container flex-start gap-8" style={{ height: '48px', overflowX: 'auto', whiteSpace: 'nowrap' }}>
                    <Dropdown menu={{ items: categoryItems }} trigger={['click']}>
                        <Button type="text" icon={<MenuOutlined />} style={{ color: 'var(--text-primary)', fontWeight: '600', border: '1px solid transparent', background: (!currentCategory && routeLocation.pathname === '/') ? 'rgba(245,197,24,0.1)' : 'transparent', padding: '4px 16px', borderRadius: '8px', height: '36px', display: 'flex', alignItems: 'center', borderColor: (!currentCategory && routeLocation.pathname === '/') ? 'var(--accent)' : 'transparent' }}>
                            All Categories
                        </Button>
                    </Dropdown>

                    <div style={{ width: '1px', height: '20px', background: 'var(--border)', margin: '0 8px', flexShrink: 0 }} />

                    <Link to="/?category=Gaming" style={{ color: currentCategory === 'Gaming' ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: currentCategory === 'Gaming' ? '#F5C518' : 'transparent', fontWeight: currentCategory === 'Gaming' ? '700' : '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Gaming</Link>
                    <Link to="/?category=Audio" style={{ color: currentCategory === 'Audio' ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: currentCategory === 'Audio' ? '#F5C518' : 'transparent', fontWeight: currentCategory === 'Audio' ? '700' : '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Audio</Link>
                    <Link to="/?category=Wearables" style={{ color: currentCategory === 'Wearables' ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: currentCategory === 'Wearables' ? '#F5C518' : 'transparent', fontWeight: currentCategory === 'Wearables' ? '700' : '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Wearables</Link>
                    <Link to="/?category=Smart Home" style={{ color: currentCategory === 'Smart Home' ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: currentCategory === 'Smart Home' ? '#F5C518' : 'transparent', fontWeight: currentCategory === 'Smart Home' ? '700' : '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Smart Home</Link>
                    <Link to="/?category=Computers %26 Laptops" style={{ color: currentCategory === 'Computers & Laptops' ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: currentCategory === 'Computers & Laptops' ? '#F5C518' : 'transparent', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Laptops</Link>
                    <Link to="/?category=Cameras %26 Photography" style={{ color: currentCategory === 'Cameras & Photography' ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: currentCategory === 'Cameras & Photography' ? '#F5C518' : 'transparent', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Cameras</Link>
                    
                    <div style={{ width: '1px', height: '20px', background: 'var(--border)', margin: '0 8px', flexShrink: 0 }} />
                    
                    <Link to="/deals" style={{ color: isPathActive('/deals') ? '#000' : '#F5C518', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: isPathActive('/deals') ? '#F5C518' : 'rgba(245,197,24,0.08)', fontWeight: '700', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', border: '1px solid rgba(245,197,24,0.3)', whiteSpace: 'nowrap' }}>⚡ Deals</Link>
                    <Link to="/customer-service" style={{ color: isPathActive('/customer-service') ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: isPathActive('/customer-service') ? '#F5C518' : 'transparent', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Support</Link>
                    <Link to="/sell" style={{ color: isPathActive('/sell') ? '#000' : 'var(--text-secondary)', fontSize: '14px', padding: '6px 16px', borderRadius: '8px', background: isPathActive('/sell') ? '#F5C518' : 'transparent', fontWeight: '500', textDecoration: 'none', display: 'flex', alignItems: 'center', height: '36px', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>Sell</Link>
                </div>
            </div>

            {/* Mobile Hamburger Drawer */}
            <Drawer
                title={<span style={{ color: '#fff', fontWeight: '800', fontSize: '18px' }}>Menu</span>}
                placement="right"
                onClose={() => setDrawerVisible(false)}
                open={drawerVisible}
                styles={{
                    header: { background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' },
                    body: { background: 'var(--bg-main)', padding: '0' },
                    mask: { backdropFilter: 'blur(4px)' }
                }}
            >
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '16px 24px', background: 'var(--bg-card)', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '4px' }}>Hello, {user ? user.username : 'Sign in'}</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                            {user ? (
                                <>
                                    <Link to="/profile" onClick={() => setDrawerVisible(false)} style={{ color: '#fff', fontSize: '16px', fontWeight: '600' }}>Your Account</Link>
                                    <Link to="/orders" onClick={() => setDrawerVisible(false)} style={{ color: '#fff', fontSize: '16px', fontWeight: '600' }}>Your Orders</Link>
                                    <span onClick={() => { logout(); setDrawerVisible(false); }} style={{ color: '#f87171', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}>Sign Out</span>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setDrawerVisible(false)} style={{ color: 'var(--accent)', fontSize: '16px', fontWeight: '700' }}>Sign In</Link>
                                    <Link to="/register" onClick={() => setDrawerVisible(false)} style={{ color: '#fff', fontSize: '16px', fontWeight: '600' }}>Create Account</Link>
                                </>
                            )}
                        </div>
                    </div>
                    
                    <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Settings</div>
                        <div onClick={() => { setDrawerVisible(false); setLocationModalVisible(true); }} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}>
                            <EnvironmentOutlined style={{ color: 'var(--text-secondary)' }} />
                            Deliver to {appLocation.city}
                        </div>
                    </div>
                </div>
            </Drawer>



            <Modal
                style={{ zIndex: 1600 }}
                title={
                    <span style={{ color: '#fff', fontWeight: '700', fontSize: '18px' }}>📍 Choose your location</span>
                }
                open={locationModalVisible}
                onCancel={() => setLocationModalVisible(false)}
                footer={null}
                width={440}
                styles={{
                    content: { background: '#15171C', border: '1px solid #24272F', borderRadius: '14px', padding: '24px' },
                    header: { background: '#15171C', borderBottom: '1px solid #24272F', borderRadius: '14px 14px 0 0', paddingTop: '32px', paddingBottom: '12px' },
                    mask: { backdropFilter: 'blur(4px)' }
                }}
            >
                <div style={{ padding: '4px 0 8px' }}>
                    <p style={{ marginBottom: '20px', color: '#9AA0A6', fontSize: '14px' }}>Select your city to see products available in your area</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        {cities.map(city => (
                            <button
                                key={city}
                                onClick={() => handleCitySelect(city)}
                                style={{
                                    background: location.city === city ? '#F5C518' : '#1A1D23',
                                    border: `1px solid ${location.city === city ? '#F5C518' : '#24272F'}`,
                                    color: location.city === city ? '#000' : '#fff',
                                    fontWeight: location.city === city ? '700' : '500',
                                    borderRadius: '8px',
                                    padding: '10px 0',
                                    fontSize: '14px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    width: '100%',
                                    fontFamily: 'inherit'
                                }}
                                onMouseEnter={e => { if (location.city !== city) { e.currentTarget.style.borderColor = '#F5C518'; e.currentTarget.style.color = '#F5C518'; } }}
                                onMouseLeave={e => { if (location.city !== city) { e.currentTarget.style.borderColor = '#24272F'; e.currentTarget.style.color = '#fff'; } }}
                            >
                                {city}
                            </button>
                        ))}
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default AmazonHeader;
