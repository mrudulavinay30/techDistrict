import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Spin, Alert, Typography, Divider, Button, Row, Col, List, Tag } from 'antd';
import { CalendarOutlined, CreditCardOutlined, InfoCircleOutlined, HomeOutlined, ShoppingOutlined } from '@ant-design/icons';
import api from '../services/api';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const { Title, Text, Paragraph } = Typography;

const OrderDetail = () => {
  const { id } = useParams();
  const { user } = useAuthStore();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        // Ensure only owner or admin can view
        if (data.user && data.user._id !== user._id && !user.isAdmin) {
          throw new Error('Not authorized to view this order');
        }
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        toast.error('Failed to load order');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, user]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spin tip="Loading order details..." size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px' }}>
        <Alert message="Error" description={error} type="error" showIcon />
      </div>
    );
  }

  const itemsPrice = order.orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const taxPrice = order.taxPrice !== undefined ? order.taxPrice : itemsPrice * 0.18;
  const shippingPrice = order.shippingPrice !== undefined ? order.shippingPrice : (itemsPrice > 100 ? 0 : 10);
  const totalPrice = order.totalPrice;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 0' }}>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Title level={2} style={{ color: '#fff', margin: 0 }}>Order Details</Title>
          <Text style={{ color: 'var(--text-secondary)' }}>
            Order ID: <span style={{ color: 'var(--accent)', fontWeight: '600' }}>#{order._id}</span>
          </Text>
        </div>
        <Button type="default" style={{ height: '40px' }}>
          <Link to="/orders">Back to Orders</Link>
        </Button>
      </div>

      <Row gutter={[24, 24]}>
        {/* Left Side: Order Info & Items */}
        <Col xs={24} lg={16}>
          <Row gutter={[24, 24]}>
            {/* Meta Info */}
            <Col span={24}>
              <Card style={{ border: '1px solid var(--border)' }}>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={8}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                      <CalendarOutlined style={{ color: 'var(--accent)' }} />
                      <span>Order Date</span>
                    </div>
                    <div style={{ fontWeight: '600', color: '#fff', marginTop: '4px' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </Col>
                  <Col xs={24} sm={8}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                      <CreditCardOutlined style={{ color: 'var(--accent)' }} />
                      <span>Payment Method</span>
                    </div>
                    <div style={{ fontWeight: '600', color: '#fff', marginTop: '4px' }}>
                      {order.paymentMethod}
                    </div>
                  </Col>
                  <Col xs={24} sm={8}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                      <InfoCircleOutlined style={{ color: 'var(--accent)' }} />
                      <span>Status</span>
                    </div>
                    <div style={{ marginTop: '4px' }}>
                      <Tag color={order.isPaid ? 'green' : 'gold'}>
                        {order.isPaid ? 'Paid' : 'Unpaid'}
                      </Tag>
                      <Tag color={order.isDelivered ? 'green' : 'blue'}>
                        {order.isDelivered ? 'Delivered' : 'Processing'}
                      </Tag>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>

            {/* Shipping Address */}
            <Col span={24}>
              <Card title={<span style={{ color: '#fff' }}><HomeOutlined style={{ marginRight: '8px', color: 'var(--accent)' }} /> Shipping Address</span>} style={{ border: '1px solid var(--border)' }}>
                <Paragraph style={{ color: '#fff', margin: 0, fontSize: '15px' }}>
                  {order.shippingAddress?.address}<br />
                  {order.shippingAddress?.city} - {order.shippingAddress?.postalCode}<br />
                  {order.shippingAddress?.country}
                </Paragraph>
              </Card>
            </Col>

            {/* Order Items */}
            <Col span={24}>
              <Card title={<span style={{ color: '#fff' }}><ShoppingOutlined style={{ marginRight: '8px', color: 'var(--accent)' }} /> Items in Order</span>} style={{ border: '1px solid var(--border)' }}>
                <List
                  dataSource={order.orderItems}
                  renderItem={item => (
                    <List.Item style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                        <div>
                          <Link to={`/product/${item.product}`} style={{ fontWeight: '600', color: '#fff', fontSize: '15px' }}>
                            {item.name}
                          </Link>
                          <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
                            Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                      <span style={{ fontWeight: '700', color: '#fff', fontSize: '15px' }}>
                        ₹{(item.quantity * item.price).toLocaleString('en-IN')}
                      </span>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>
        </Col>

        {/* Right Side: Order Receipt Summary */}
        <Col xs={24} lg={8}>
          <Card title={<span style={{ color: '#fff' }}>Order Summary</span>} style={{ border: '1px solid var(--border)', position: 'sticky', top: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <Text style={{ color: 'var(--text-secondary)' }}>Items Subtotal</Text>
              <Text style={{ color: '#fff', fontWeight: '500' }}>₹{itemsPrice.toLocaleString('en-IN')}</Text>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <Text style={{ color: 'var(--text-secondary)' }}>Shipping</Text>
              <Text style={{ color: shippingPrice === 0 ? 'var(--accent)' : '#fff', fontWeight: '500' }}>
                {shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}
              </Text>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <Text style={{ color: 'var(--text-secondary)' }}>GST (18%)</Text>
              <Text style={{ color: '#fff', fontWeight: '500' }}>₹{taxPrice.toLocaleString('en-IN')}</Text>
            </div>
            <Divider style={{ margin: '16px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: '#fff', fontSize: '16px', fontWeight: '700' }}>Order Total</Text>
              <Text style={{ color: 'var(--accent)', fontSize: '20px', fontWeight: '900' }}>
                ₹{totalPrice.toLocaleString('en-IN')}
              </Text>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default OrderDetail;
