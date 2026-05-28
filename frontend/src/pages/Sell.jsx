import { useEffect, useState } from 'react';
import { Form, Input, InputNumber, Select, Button, Card, Table, Modal, Typography, Row, Col } from 'antd';
import { DeleteOutlined, PlusOutlined, ShopOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import api from '../services/api';
import toast from 'react-hot-toast';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

// Categories list matching Header categories
const categories = [
    'Audio',
    'Wearables',
    'Gaming',
    'Computers & Laptops',
    'Mobile Accessories',
    'Smart Home',
    'Computer Accessories',
    'Storage Devices',
    'Monitors & Displays',
    'Cameras & Photography',
    'Office Electronics'
];

const Sell = () => {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [form] = Form.useForm();

    const fetchProducts = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const { data } = await api.get('/products', { params: { user: user._id } });
            // API returns { products, page, pages }
            setProducts(data.products || []);
        } catch (err) {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchProducts();
        }
    }, [user]);

    const handleCreateProduct = async (values) => {
        setSubmitting(true);
        try {
            await api.post('/products', values);
            toast.success('Product listed successfully!');
            form.resetFields();
            fetchProducts();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to list product');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteProduct = async (id) => {
        setDeletingId(id);
        try {
            await api.delete(`/products/${id}`);
            toast.success('Product deleted successfully');
            setProducts((prev) => prev.filter((p) => p._id !== id));
        } catch (err) {
            toast.error(err.response?.data?.message || 'Delete failed');
        } finally {
            setDeletingId(null);
        }
    };

    const confirmDelete = (id) => {
        Modal.confirm({
            title: 'Delete Product',
            content: 'Are you sure you want to delete this product listing?',
            okText: 'Delete',
            okType: 'danger',
            cancelText: 'Cancel',
            onOk: () => handleDeleteProduct(id),
            okButtonProps: { style: { background: '#f87171', borderColor: '#f87171', color: '#fff' } }
        });
    };

    // If NOT logged in, show onboarding landing page
    if (!user) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '40px 20px' }}>
                <Card style={{ maxWidth: 800, width: '100%', padding: '24px', textAlign: 'center', border: '1px solid var(--border)' }}>
                    <ShopOutlined style={{ fontSize: '64px', color: 'var(--accent)', marginBottom: '24px' }} />
                    <Title level={1} style={{ color: '#fff', marginBottom: '16px' }}>Become a Seller on TechDistrict</Title>
                    <Paragraph style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '600px', margin: '0 auto 32px' }}>
                        Join our premier marketplace for high-performance tech gear, computers, audio equipment, smart devices, and gaming accessories. Start listing your products and reach thousands of customers today.
                    </Paragraph>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                        <Button type="primary" size="large" onClick={() => navigate('/login?redirect=/sell')} style={{ height: '48px', padding: '0 32px' }}>
                            Sign In to Start Selling
                        </Button>
                        <Button size="large" onClick={() => navigate('/register?redirect=/sell')} style={{ height: '48px', padding: '0 32px' }}>
                            Create Seller Account
                        </Button>
                    </div>
                </Card>
            </div>
        );
    }

    const columns = [
        {
            title: 'Product',
            dataIndex: 'image',
            key: 'image',
            width: 80,
            render: (text, record) => (
                <img src={record.image} alt={record.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
            )
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text) => <Text style={{ color: '#fff', fontWeight: '600' }}>{text}</Text>
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (text) => <Text style={{ color: 'var(--text-secondary)' }}>{text}</Text>
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            render: (text) => <Text style={{ color: 'var(--accent)', fontWeight: '600' }}>₹{text.toLocaleString('en-IN')}</Text>
        },
        {
            title: 'Stock',
            dataIndex: 'stock',
            key: 'stock',
            render: (text) => <Text style={{ color: 'var(--text-secondary)' }}>{text}</Text>
        },
        {
            title: 'Actions',
            key: 'actions',
            width: 100,
            render: (_, record) => (
                <Button 
                    type="text" 
                    danger 
                    icon={<DeleteOutlined />} 
                    onClick={() => confirmDelete(record._id)} 
                    loading={deletingId === record._id} 
                />
            )
        }
    ];

    return (
        <div className="container" style={{ padding: '40px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                <ShopOutlined style={{ fontSize: '32px', color: 'var(--accent)' }} />
                <Title level={2} style={{ margin: 0, color: '#fff' }}>Seller Portal</Title>
            </div>

            <Row gutter={[24, 24]}>
                {/* Left Side: Create Product Form */}
                <Col xs={24} lg={9}>
                    <Card title={<span style={{ color: '#fff', fontWeight: '700' }}><PlusOutlined style={{ marginRight: '8px', color: 'var(--accent)' }} /> List a New Product</span>} style={{ border: '1px solid var(--border)' }}>
                        <Form form={form} layout="vertical" onFinish={handleCreateProduct}>
                            <Form.Item
                                name="name"
                                label="Product Name"
                                rules={[{ required: true, message: 'Please enter product name' }]}
                            >
                                <Input placeholder="e.g. Sony WH-1000XM5" />
                            </Form.Item>

                            <Form.Item
                                name="category"
                                label="Category"
                                rules={[{ required: true, message: 'Please select a category' }]}
                            >
                                <Select placeholder="Select category">
                                    {categories.map((cat) => (
                                        <Option key={cat} value={cat}>{cat}</Option>
                                    ))}
                                </Select>
                            </Form.Item>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        name="price"
                                        label="Price (₹)"
                                        rules={[
                                            { required: true, message: 'Please enter price' },
                                            { type: 'number', min: 1, message: 'Price must be greater than 0' }
                                        ]}
                                    >
                                        <InputNumber style={{ width: '100%' }} placeholder="Price" min={1} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        name="stock"
                                        label="Stock Quantity"
                                        rules={[
                                            { required: true, message: 'Please enter stock quantity' },
                                            { type: 'number', min: 0, message: 'Stock cannot be negative' }
                                        ]}
                                    >
                                        <InputNumber style={{ width: '100%' }} placeholder="Stock" min={0} />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item
                                name="image"
                                label="Image URL"
                                rules={[
                                    { required: true, message: 'Please enter product image URL' },
                                    { type: 'url', message: 'Please enter a valid URL' }
                                ]}
                            >
                                <Input placeholder="https://images.unsplash.com/..." />
                            </Form.Item>

                            <Form.Item
                                name="description"
                                label="Description"
                                rules={[{ required: true, message: 'Please enter product description' }]}
                            >
                                <Input.TextArea rows={4} placeholder="Detailed product specifications, warranty, etc." />
                            </Form.Item>

                            <Form.Item style={{ marginBottom: 0 }}>
                                <Button type="primary" htmlType="submit" loading={submitting} block style={{ height: '40px' }}>
                                    List Product
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>

                {/* Right Side: Active Listings */}
                <Col xs={24} lg={15}>
                    <Card title={<span style={{ color: '#fff', fontWeight: '700' }}><ShoppingOutlined style={{ marginRight: '8px', color: 'var(--accent)' }} /> Your Active Listings</span>} style={{ border: '1px solid var(--border)' }}>
                        <Table
                            columns={columns}
                            dataSource={products}
                            rowKey="_id"
                            loading={loading}
                            pagination={{ pageSize: 5 }}
                            locale={{ emptyText: <div style={{ padding: '20px', color: 'var(--text-secondary)' }}>No active listings. Use the form to list your first product!</div> }}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Sell;
