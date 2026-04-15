import { Typography, Card, Collapse, Button } from 'antd';
import { CustomerServiceOutlined, QuestionCircleOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

const CustomerService = () => {
    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <Title level={2} style={{ color: '#fff' }}><CustomerServiceOutlined style={{ color: '#F5C518' }} /> Customer Service</Title>
            <Paragraph style={{ color: 'var(--text-secondary)' }}>We are here to help you with any questions or issues.</Paragraph>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
                <Card title={<span style={{ color: '#fff', fontWeight: '700' }}><PhoneOutlined style={{ color: '#F5C518' }} /> Call Us</span>} bordered={false} style={{ textAlign: 'center', background: 'var(--bg-card)', border: '1px solid var(--border)' }} headStyle={{ borderBottom: '1px solid var(--border)' }}>
                    <Title level={4} style={{ color: '#fff' }}>1800-123-4567</Title>
                    <Paragraph style={{ color: 'var(--text-secondary)' }}>Available 24/7</Paragraph>
                </Card>
                <Card title={<span style={{ color: '#fff', fontWeight: '700' }}><MailOutlined style={{ color: '#F5C518' }} /> Email Us</span>} bordered={false} style={{ textAlign: 'center', background: 'var(--bg-card)', border: '1px solid var(--border)' }} headStyle={{ borderBottom: '1px solid var(--border)' }}>
                    <Title level={4} style={{ color: '#fff' }}>support@techdistrict.com</Title>
                    <Paragraph style={{ color: 'var(--text-secondary)' }}>Response within 24 hours</Paragraph>
                </Card>
            </div>

            <Title level={3} style={{ color: '#fff' }}><QuestionCircleOutlined style={{ color: '#F5C518' }} /> Frequently Asked Questions</Title>
            <Collapse defaultActiveKey={['1']} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px' }}>
                <Panel header={<strong style={{ color: '#fff' }}>Where is my order?</strong>} key="1" style={{ borderBottom: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>You can track your order in the "Your Orders" section of your account.</p>
                </Panel>
                <Panel header={<strong style={{ color: '#fff' }}>How do I return an item?</strong>} key="2" style={{ borderBottom: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>Go to "Your Orders", select the item you want to return, and click "Return Item".</p>
                </Panel>
                <Panel header={<strong style={{ color: '#fff' }}>What payment methods do you accept?</strong>} key="3" style={{ borderBottom: 'none' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>We accept Credit/Debit Cards, UPI, Net Banking, and Cash on Delivery.</p>
                </Panel>
            </Collapse>
        </div>
    );
};

export default CustomerService;
