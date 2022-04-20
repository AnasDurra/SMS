import {React, useState } from 'react';
import { Dropdown, Layout, Menu } from 'antd';
import { BookOutlined, DashboardOutlined, GroupOutlined, IdcardOutlined, PartitionOutlined, SolutionOutlined, TeamOutlined, UsergroupAddOutlined } from '@ant-design/icons';
import { Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Header, Footer, Sider, Content } = Layout;

const SubMenu = Menu.SubMenu;

const profile = (
  <Menu>
    <Menu.Item key='profile1'>Profile</Menu.Item>
    <Menu.Item key='profile2'>Log Out</Menu.Item>
  </Menu>
);


export default function BasicLayout(props) {
    const [collapse, setCollapse] = useState(false);
    const navigate = useNavigate();
    
    return (
      <Layout>
        <Sider 
          theme='light'  
          collapsible 
          collapsed={collapse} 
          width={256} 
          style={{ minHeight: '100vh' }} 
          onCollapse={() => setCollapse(!collapse)}>
          <div style={{ height: '64px', textAlign:'center'}}> <h2>SMS</h2> </div>
          <Menu theme='ligt' mode='inline' defaultSelectedKeys={['1']} >

            <Menu.Item key='1' onClick={() => navigate('/')}>
                <DashboardOutlined />
                <span>Dashboard</span>
            </Menu.Item>

            <SubMenu
              key='sub1'
              title={
                <span>
                  <UsergroupAddOutlined />
                  <span>Admins</span>
                </span>
              }>
              <Menu.Item key='2'>All Admins</Menu.Item>
              <Menu.Item key='3'>Add Admin</Menu.Item>
            </SubMenu>

            <SubMenu
              key='sub2' 
              title={
              <span>
                <BookOutlined />
                <span>Subjects</span>
              </span>}
            >
                <Menu.Item key='4'>All Subjects</Menu.Item>
                <Menu.Item key='5'>Add Subject</Menu.Item>
            </SubMenu>

            <SubMenu
              key='sub3' 
              title={
              <span>
                <SolutionOutlined />
                <span>Teachers</span>
              </span>}
            >
                <Menu.Item key='6'>All Teachers</Menu.Item>
                <Menu.Item key='7'>Add Teacher</Menu.Item>
            </SubMenu>

            <SubMenu
              key='sub4' 
              title={
              <span>
                <GroupOutlined />
                <span>Classes</span>
              </span>}
            >
                <Menu.Item key='8' onClick={() => navigate('/classes')}>All Classes</Menu.Item>
                <Menu.Item key='9'>Add Class</Menu.Item>
            </SubMenu>

            <SubMenu
              key='sub5' 
              title={
              <span>
                <TeamOutlined />
                <span>Students</span>
              </span>}
            >
                <Menu.Item key='10'>All Students</Menu.Item>
                <Menu.Item key='11'>Add Student</Menu.Item>
            </SubMenu>

            <Menu.Item key='12'>
              <IdcardOutlined />
                <span>Parents</span>
            </Menu.Item>

            <SubMenu
              key='sub6' 
              title={
              <span>
                <PartitionOutlined />
                <span>Classrooms</span>
              </span>}
            >
                <Menu.Item key='13'>All Classrooms</Menu.Item>
                <Menu.Item key='14'>Add Classroom</Menu.Item>
            </SubMenu>

          </Menu>

        </Sider>
        <Layout>
          <Header style={{ background: '#1DA57A', padding: 0 }}>
            <Dropdown overlay={profile} placement="bottomRight" arrow>
              <Avatar style={{position: 'absolute', right:'10px', top: '15px'}} size={32} icon={<UserOutlined />} />
            </Dropdown>
          </Header>
          <Content>
            <div style={{ padding: 24 }}>{props.children}</div>
            {/* {props.children} */}
          </Content>
          {/* <Footer style={{ textAlign: 'center' }}>footer</Footer> */}
        </Layout>
      </Layout>
    );
}