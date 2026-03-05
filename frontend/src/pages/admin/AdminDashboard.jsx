import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaUsers, FaHome, FaCalendarCheck, FaDollarSign } from 'react-icons/fa';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';
import axios from '../../api/axios';
import AdminLayout from '../../layouts/AdminLayout';
import DataTable, { Badge } from '../../components/admin/DataTable';

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const KPICard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 20px;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;

const IconBox = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  
  ${({ $color }) => {
        switch ($color) {
            case 'blue': return 'background: #eff6ff; color: #3b82f6;';
            case 'green': return 'background: #f0fdf4; color: #22c55e;';
            case 'purple': return 'background: #faf5ff; color: #a855f7;';
            case 'orange': return 'background: #fff7ed; color: #f97316;';
            default: return 'background: #f1f5f9; color: #64748b;';
        }
    }}
`;

const KPIContent = styled.div`
  display: flex;
  flex-direction: column;
  
  h4 {
    margin: 0;
    font-size: 14px;
    color: #64748b;
    font-weight: 500;
  }
  
  span {
    font-size: 24px;
    font-weight: 700;
    color: #0f172a;
    margin-top: 4px;
  }
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
`;

const ChartCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  height: 400px;
  
  h3 {
    margin: 0 0 24px 0;
    font-size: 18px;
    color: #0f172a;
  }
`;

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tableLoading, setTableLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchStats();
        fetchUsers(1, '');
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get('/api/admin/stats');
            setStats(res.data);
        } catch (err) {
            console.error('Error fetching stats:', err);
        }
    };

    const fetchUsers = async (pageNum, searchTerm) => {
        setTableLoading(true);
        try {
            const res = await axios.get(`/api/admin/users?page=${pageNum}&search=${searchTerm}`);
            setUsers(res.data.users);
            setTotalPages(res.data.totalPages);
            setPage(res.data.currentPage);
        } catch (err) {
            console.error('Error fetching users:', err);
        } finally {
            setTableLoading(false);
            setLoading(false);
        }
    };

    const handleSearch = (term) => {
        setSearch(term);
        // Debounce could be added here
        fetchUsers(1, term);
    };

    const handlePageChange = (newPage) => {
        fetchUsers(newPage, search);
    };

    // Mock data for charts since we don't have historical data in API yet
    const chartData = [
        { name: 'Jan', users: 400, revenue: 2400 },
        { name: 'Feb', users: 300, revenue: 1398 },
        { name: 'Mar', users: 200, revenue: 9800 },
        { name: 'Apr', users: 278, revenue: 3908 },
        { name: 'May', users: 189, revenue: 4800 },
        { name: 'Jun', users: 239, revenue: 3800 },
    ];

    const userColumns = [
        { key: 'username', label: 'User' },
        { key: 'email', label: 'Email' },
        {
            key: 'role', label: 'Role', render: (row) => (
                <span style={{ textTransform: 'capitalize' }}>{row.role}</span>
            )
        },
        {
            key: 'status', label: 'Status', render: (row) => (
                <Badge $status={row.status || 'active'}>{row.status || 'active'}</Badge>
            )
        },
    ];

    if (loading && !stats) return <div>Loading...</div>;

    return (
        <AdminLayout>
            <DashboardGrid>
                <KPICard>
                    <IconBox $color="blue"><FaUsers /></IconBox>
                    <KPIContent>
                        <h4>Total Users</h4>
                        <span>{stats?.totalUsers || 0}</span>
                    </KPIContent>
                </KPICard>
                <KPICard>
                    <IconBox $color="purple"><FaHome /></IconBox>
                    <KPIContent>
                        <h4>Active Listings</h4>
                        <span>{stats?.totalListings || 0}</span>
                    </KPIContent>
                </KPICard>
                <KPICard>
                    <IconBox $color="green"><FaCalendarCheck /></IconBox>
                    <KPIContent>
                        <h4>New Bookings</h4>
                        <span>{stats?.totalBookings || 0}</span>
                    </KPIContent>
                </KPICard>
                <KPICard>
                    <IconBox $color="orange"><FaDollarSign /></IconBox>
                    <KPIContent>
                        <h4>Total Revenue</h4>
                        <span>${(stats?.totalRevenue || 0).toLocaleString()}</span>
                    </KPIContent>
                </KPICard>
            </DashboardGrid>

            <ChartsGrid>
                <ChartCard>
                    <h3>New Users Trend</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="users"
                                stroke="#3b82f6"
                                strokeWidth={3}
                                dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard>
                    <h3>Revenue Analytics</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                            <Tooltip
                                cursor={{ fill: '#f1f5f9' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                formatter={(value) => [`$${value}`, 'Revenue']}
                            />
                            <Bar dataKey="revenue" fill="#f97316" radius={[4, 4, 0, 0]} barSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </ChartsGrid>

            <DataTable
                title="User Management"
                columns={userColumns}
                data={users}
                loading={tableLoading}
                onSearch={handleSearch}
                onPageChange={handlePageChange}
                currentPage={page}
                totalPages={totalPages}
            />
        </AdminLayout>
    );
};

export default AdminDashboard;
