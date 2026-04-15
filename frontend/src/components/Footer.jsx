import { Layout, Row, Col, Typography, Divider } from 'antd';
import { Link } from 'react-router-dom';
import {
    FacebookOutlined,
    TwitterOutlined,
    InstagramOutlined,
    YoutubeOutlined
} from '@ant-design/icons';

const { Footer } = Layout;
const { Title, Text } = Typography;

const AmazonFooter = () => {
    const footerSections = [
        {
            title: 'Get to Know Us',
            links: [
                { name: 'About Us', path: '/about' },
                { name: 'Careers', path: '/careers' },
                { name: 'Press Releases', path: '/press' },
                { name: 'Shop App Science', path: '/science' }
            ]
        },
        {
            title: 'Connect with Us',
            links: [
                { name: 'Facebook', path: '#', icon: <FacebookOutlined /> },
                { name: 'Twitter', path: '#', icon: <TwitterOutlined /> },
                { name: 'Instagram', path: '#', icon: <InstagramOutlined /> },
                { name: 'YouTube', path: '#', icon: <YoutubeOutlined /> }
            ]
        },
        {
            title: 'Make Money with Us',
            links: [
                { name: 'Sell on Shop App', path: '/sell' },
                { name: 'Become an Affiliate', path: '/affiliate' },
                { name: 'Advertise Your Products', path: '/advertise' },
                { name: 'Shop App Pay', path: '/pay' }
            ]
        },
        {
            title: 'Let Us Help You',
            links: [
                { name: 'Your Account', path: '/profile' },
                { name: 'Returns Centre', path: '/returns' },
                { name: '100% Purchase Protection', path: '/protection' },
                { name: 'Help', path: '/help' }
            ]
        }
    ];

    return (
        <>
            {/* Back to Top */}
            <div
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{
                    background: '#37475A',
                    color: '#fff',
                    textAlign: 'center',
                    padding: '15px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 'bold'
                }}
            >
                Back to top
            </div>

            {/* Main Footer */}
            <Footer style={{
                background: '#232F3E',
                color: '#fff',
                padding: '40px 20px'
            }}>
                <div style={{ maxWidth: '1500px', margin: '0 auto' }}>
                    <Row gutter={[32, 32]}>
                        {footerSections.map((section, index) => (
                            <Col xs={24} sm={12} md={6} key={index}>
                                <Title level={5} style={{ color: '#fff', marginBottom: '16px' }}>
                                    {section.title}
                                </Title>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {section.links.map((link, linkIndex) => (
                                        <Link
                                            key={linkIndex}
                                            to={link.path}
                                            style={{
                                                color: '#DDD',
                                                fontSize: '13px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px'
                                            }}
                                        >
                                            {link.icon && link.icon}
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </Col>
                        ))}
                    </Row>

                    <Divider style={{ borderColor: '#3a4553', margin: '40px 0' }} />

                    {/* Logo and Copyright */}
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            color: '#fff',
                            fontSize: '24px',
                            fontWeight: 'bold',
                            marginBottom: '20px',
                            display: 'inline-block',
                            padding: '5px 15px',
                            border: '1px solid #FF9900',
                            borderRadius: '4px'
                        }}>
                            <span style={{ color: '#FF9900' }}>Shop</span>
                            <span style={{ color: '#fff' }}>App</span>
                        </div>

                        <div style={{
                            color: '#DDD',
                            fontSize: '12px',
                            marginTop: '20px'
                        }}>
                            <Text style={{ color: '#DDD' }}>
                                © 2025 Shop App. All rights reserved.
                            </Text>
                        </div>
                    </div>
                </div>
            </Footer>

            {/* Bottom Footer */}
            <div style={{
                background: '#131A22',
                color: '#DDD',
                padding: '20px',
                textAlign: 'center',
                fontSize: '11px'
            }}>
                <div style={{ maxWidth: '1500px', margin: '0 auto' }}>
                    <Row gutter={[16, 16]} justify="center">
                        <Col>
                            <Link to="/conditions" style={{ color: '#DDD' }}>Conditions of Use</Link>
                        </Col>
                        <Col>
                            <Link to="/privacy" style={{ color: '#DDD' }}>Privacy Notice</Link>
                        </Col>
                        <Col>
                            <Link to="/cookies" style={{ color: '#DDD' }}>Cookies Notice</Link>
                        </Col>
                        <Col>
                            <Link to="/ads" style={{ color: '#DDD' }}>Interest-Based Ads</Link>
                        </Col>
                    </Row>
                </div>
            </div>
        </>
    );
};

export default AmazonFooter;
