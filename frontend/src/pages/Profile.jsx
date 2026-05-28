import { useEffect, useState } from 'react';
import { Form, Input, Button, Card, Typography, Alert } from 'antd';
import useAuthStore from '../store/useAuthStore';
import api from '../services/api';
import toast from 'react-hot-toast';

const { Title } = Typography;

const Profile = () => {
    const { user, updateUser } = useAuthStore();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        if (values.password !== values.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        setLoading(true);
        try {
            // Note: Backend update profile endpoint needs to be implemented or used if available
            // For now assuming a simple update logic or just simulating
            // const { data } = await api.put('/auth/profile', values); 
            // updateUser(data);
            toast.success('Profile updated (Simulation)');
        } catch (err) {
            toast.error('Update failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
            <Card style={{ maxWidth: 600, width: '100%', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <Title level={2}>User Profile</Title>
                <Form
                    layout="vertical"
                    initialValues={{ username: user?.username, email: user?.email }}
                    onFinish={onFinish}
                >
                    <Form.Item name="username" label="Username">
                        <Input />
                    </Form.Item>
                    <Form.Item name="email" label="Email">
                        <Input disabled />
                    </Form.Item>
                    <Form.Item name="password" label="New Password">
                        <Input.Password />
                    </Form.Item>
                    <Form.Item name="confirmPassword" label="Confirm New Password">
                        <Input.Password />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading}>
                        Update
                    </Button>
                </Form>
            </Card>
        </div>
    );
};

export default Profile;
