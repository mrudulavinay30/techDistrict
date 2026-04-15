import { Typography, Button, Steps, Card } from 'antd';
import { ShopOutlined, UploadOutlined, DollarOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;
const { Step } = Steps;

const Sell = () => {
    const navigate = useNavigate();

    return (
        <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <Title level={1} style={{ color: '#fff' }}>Sell on TechDistrict</Title>
            <Paragraph style={{ fontSize: '18px', color: 'var(--text-secondary)' }}>Reach millions of customers and grow your business with us.</Paragraph>

            <Button
                type="primary"
                size="large"
                style={{ background: '#F5C518', borderColor: '#F5C518', color: '#000', fontWeight: '800', height: '50px', fontSize: '18px', padding: '0 40px', marginBottom: '50px', borderRadius: '10px' }}
                onClick={() => navigate('/register?role=seller')}
            >
                Start Selling
            </Button>

            <Title level={3} style={{ color: '#fff' }}>How it works</Title>
            <Steps current={-1} style={{ marginTop: '30px' }}>
                <Step title="Register" description="Create your seller account" icon={<ShopOutlined />} />
                <Step title="List Products" description="Upload your products" icon={<UploadOutlined />} />
                <Step title="Deliver" description="Ship to customers" icon={<CheckCircleOutlined />} />
                <Step title="Get Paid" description="Receive payments securely" icon={<DollarOutlined />} />
            </Steps>

            <div style={{ marginTop: '60px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '30px' }}>
                <Card title={<span style={{ color: '#fff', fontWeight: '700' }}>📉 Low Fees</span>} bordered={false} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }} headStyle={{ borderBottom: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>Competitive referral fees and no hidden charges.</p>
                </Card>
                <Card title={<span style={{ color: '#fff', fontWeight: '700' }}>🔒 Secure Payments</span>} bordered={false} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }} headStyle={{ borderBottom: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>Timely payments directly to your bank account.</p>
                </Card>
                <Card title={<span style={{ color: '#fff', fontWeight: '700' }}>🎧 24/7 Support</span>} bordered={false} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }} headStyle={{ borderBottom: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>Dedicated seller support to help you succeed.</p>
                </Card>
            </div>
        </div>
    );
};

export default Sell;
