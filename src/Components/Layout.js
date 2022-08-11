import { React, useEffect, useState } from 'react';
import { Badge, Image, Dropdown, Layout, Menu, Select, Typography } from 'antd';
import { BookOutlined, CalendarOutlined, CarOutlined, CheckCircleOutlined, CheckSquareOutlined, ContainerOutlined, DashboardOutlined, DislikeOutlined, DownCircleOutlined, FileExclamationOutlined, FormOutlined, GroupOutlined, IdcardOutlined, PartitionOutlined, PlaySquareOutlined, ReadOutlined, SolutionOutlined, TeamOutlined, UsergroupAddOutlined } from '@ant-design/icons';
import { Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { connect } from "react-redux";
import * as userActions from '../redux/user/actions';
import * as complainsActions from '../redux/complains/actions';
import * as archiveActions from '../redux/archive/actions';
import * as adminActions from '../redux/admins/actions';


function BasicLayout(props) {
  const [collapse, setCollapse] = useState(false);
  const navigate = useNavigate();
  const { Header, Sider, Content } = Layout;
  const user = props.user;

  useEffect(() => {
    if (user && (user.data.role === 0 || user.data.role === 1)) {
      props.getComplains();
      props.getYears();
      props.getActiveYear();
      props.check();
      props.getTags();
    }
  }, []);

  const changeYear = (v) => {
    if (props.activeYear.year == v) {
      console.log(v);
    }
    else {
      props.changeYearN({
        year: v
      });
      navigate('/');
      setTimeout(() => window.location.reload(true), 500);
    }
  }


  const complains = props.complains;
  let notSeenComplains = [];
  if (complains) {
    complains.map(c => {
      if (c.seen === 0) {
        notSeenComplains = notSeenComplains.concat(c);
      }
    })
  }

  const SubMenu = Menu.SubMenu;
  const { Option } = Select;

  let tags = [];
  if (user && (user.data.role === 0 || user.data.role === 1)) {
    user.data.admin.responsibilities.map((t) => {
      tags = tags.concat(t.id);
    })
  }

  const logOut = () => {
    props.userLogOut();
    navigate('/login');
  }

  const profile = (
    <Menu>
      <Menu.Item key='profile1' onClick={() => navigate('/profile')}>
        Profile
      </Menu.Item>
      <Menu.Item key='profile2' onClick={logOut} >Log Out</Menu.Item>
    </Menu>
  );


  let contentStyle = {};
  if (!collapse) {
    contentStyle = {
      marginLeft: '270px'
    }
  }
  else {
    contentStyle = {
      marginLeft: '100px'
    }
  }

  const adminLayout = (
    <Layout>
      <Sider
        theme='light'
        collapsible
        collapsed={collapse}
        width={256}
        style={{ position: 'fixed', overflow: 'auto', height: '93.3vh' }}
        onCollapse={() => setCollapse(!collapse)}>
        <div style={{ height: '90px', textAlign: 'center' }}>
          {/* <h2 style={{ padding: '20px' }}>SMS</h2> */}
          {!collapse ?
            <Image
              style={{ marginLeft: '0px', position: 'relative', bottom: '38px' }}
              preview={false}
              width={175}
              height={160}
              src="/brighttt.png"
            />
            : null}
        </div>
        <Menu theme='ligt' mode='inline' defaultSelectedKeys={['1']} >

          <Menu.Item key='1' onClick={() => navigate('/')}>
            <DashboardOutlined />
            <span>Dashboard</span>
          </Menu.Item>

          {user && user.data.role === 0 ?
            <SubMenu
              key='sub1'
              title={
                <span>
                  <UsergroupAddOutlined />
                  <span>Admins</span>
                </span>
              }>
              <Menu.Item key='2' onClick={() => navigate('/admins')} >All Admins</Menu.Item>
              {props.checkYear ? props.checkYear.result == 1 ?
                <Menu.Item key='3' onClick={() => navigate('/admin/create')} >Add Admin</Menu.Item>
                : null : null}
            </SubMenu>
            : null}

          <SubMenu
            key='sub3'
            title={
              <span>
                <SolutionOutlined />
                <span>Teachers</span>
              </span>}
          >
            <Menu.Item key='6' onClick={() => navigate('/teachers')}>All Teachers</Menu.Item>
            {props.checkYear ? props.checkYear.result == 1 ?
              <Menu.Item key='7' onClick={() => navigate('/teacher/create')}>Add Teacher</Menu.Item>
              : null : null}
          </SubMenu>

          <Menu.Item key='12' onClick={() => navigate('/parents')}>
            <IdcardOutlined />
            <span>Parents</span>
          </Menu.Item>

          <SubMenu
            key='sub5'
            title={
              <span>
                <TeamOutlined />
                <span>Students</span>
              </span>}
          >
            <Menu.Item key='10' onClick={() => navigate('/students')}>All Students</Menu.Item>
            {props.checkYear ? props.checkYear.result == 1 ?
              <Menu.Item key='11' onClick={() => navigate('/student/create')} >Add Student</Menu.Item>
              : null : null}
          </SubMenu>

          <Menu.Item
            key='4'
            onClick={() => navigate('/subjects')}
          >
            <span>
              <BookOutlined />
              <span>Subjects</span>
            </span>
          </Menu.Item>

          <Menu.Item key='8' onClick={() => navigate('/classes')}>
            <GroupOutlined />
            <span>Classes</span>
          </Menu.Item>

          <SubMenu
            key='sub6'
            title={
              <span>
                <PartitionOutlined />
                <span>Classrooms</span>
              </span>}
          >
            <Menu.Item key='13' onClick={() => navigate('/classrooms')}>All Classrooms</Menu.Item>
            {props.checkYear ? props.checkYear.result == 1 ?
              <Menu.Item key='14' onClick={() => navigate('/classroom/create')}>Add Classroom</Menu.Item>
              : null : null}
          </SubMenu>

          {tags.includes(5) ? props.checkYear ? props.checkYear.result == 1 ?
            <Menu.Item
              key='16'
              onClick={() => navigate('/absents')}
            >
              <span>
                <FormOutlined />
                <span>Absents</span>
              </span>
            </Menu.Item>
            : null : null : null}

          {tags.includes(1) ?
            <Menu.Item key='15' onClick={() => navigate('/events')}>
              <CalendarOutlined />
              <span>Events</span>
            </Menu.Item>
            : null}

          {tags.includes(3) ?
            <Menu.Item key='21' onClick={() => navigate('/complains')}>
              <DislikeOutlined />
              <span>Complains</span>
              <Badge count={notSeenComplains.length} style={{ marginLeft: '10px' }} />
            </Menu.Item>
            : null}

          {tags.includes(4) ? props.checkYear ? props.checkYear.result == 1 ?
            <SubMenu
              key='sub7'
              title={
                <span>
                  <ReadOutlined />
                  <span>Library</span>
                </span>
              }>
              <Menu.Item key='17' onClick={() => navigate('/categories')} >Categories</Menu.Item>
              <Menu.Item key='18' onClick={() => navigate('/books')} >Books</Menu.Item>
            </SubMenu>
            : null : null : null}





          {tags.includes(2) ?
            <SubMenu
              key='sub8'
              title={
                <span>
                  <CarOutlined />
                  <span>Transportation</span>
                </span>
              }>
              <Menu.Item key='19' onClick={() => navigate('/buses')} >Buses</Menu.Item>
              {props.checkYear ? props.checkYear.result == 1 ?
                <Menu.Item key='20' onClick={() => navigate('/bus/create')} >Add Bus</Menu.Item>
                : null : null}
            </SubMenu>
            : null}

          {props.checkYear ? props.checkYear.result == 1 && !!user && user.data.role === 0 ?
            <Menu.Item key='22' onClick={() => navigate('/import')}>
              <DownCircleOutlined />
              <span>Import</span>
            </Menu.Item>
            : null : null}

          <Menu.Item
            key='23'
            onClick={() => navigate('/certificates')}
          >
            <span>
              <ContainerOutlined />
              <span>Certificates</span>
            </span>
          </Menu.Item>

          <Menu.Item
            key='24'
            onClick={() => navigate('/tutorial')}
          >
            <span>
              <PlaySquareOutlined />
              <span>Tutorials</span>
            </span>
          </Menu.Item>


        </Menu>
      </Sider>
      <Layout>
        <Header style={{ background: '#7595a8', padding: 0 }}>
          <Dropdown overlay={profile} placement="bottomRight" arrow>
            <Avatar style={{ position: 'absolute', right: '25px', top: '15px' }} size={32} icon={<UserOutlined />} />
          </Dropdown>
          <Select
            style={{ color: 'white', position: 'absolute', right: '80px', top: '15px' }}
            bordered={false}
            value={props.activeYear ?
              props.activeYear.year.toString() + '-' + (props.activeYear.year + 1).toString()
              : null
            }
            onSelect={(v) => changeYear(v)}
          >
            {props.years.map((year) => {
              return <Option key={year.year}>{year.year.toString() + '-' + (year.year + 1).toString()}</Option>
            })}
          </Select>
        </Header>
        <Content style={contentStyle}>
          <div style={{ padding: 24 }}>{props.children}</div>
          {/* {props.children} */}
        </Content>
        {/* <Footer style={{ textAlign: 'center' }}>footer</Footer> */}
      </Layout>
    </Layout>
  );

  const teacherLayout = (
    <Layout>
      <Layout>
        <Header style={{ background: '#7595a8', padding: 0 }}>
          <Dropdown overlay={profile} placement="bottomRight" arrow>
            <Avatar style={{ position: 'absolute', right: '25px', top: '15px' }} size={32} icon={<UserOutlined />} />
          </Dropdown>
          <Menu theme="dark"
            mode="horizontal"
            defaultSelectedKeys={['home']}
            style={{ background: '#7595a8', padding: 0, margin: '0px 50px' }}>
            <Menu.Item key={"home"} onClick={() => navigate('/teacher/home')}>Home</Menu.Item>
            <Menu.Item key={"subjects_classrooms"} onClick={() => navigate('/teacher/area')}>My Area</Menu.Item>
            <Menu.Item key={"library"} onClick={() => navigate('/teacher/categories')}>Library</Menu.Item>
            <Menu.Item key={"marks"} onClick={() => navigate('/teacher/marks/add')}>Set Marks</Menu.Item>
            <Menu.Item key={"marksEdit"} onClick={() => navigate('/teacher/marks/edit')}>Edit Marks</Menu.Item>
            <Menu.Item key={"assignments"} onClick={() => navigate('/assignments')}>Assignments</Menu.Item>
            <Menu.Item key={"setAssignments"} onClick={() => navigate('/assignments/create')}>Set Assignments</Menu.Item>
            <Menu.Item key={"objection"} onClick={() => navigate('/objection')}>Marks objection</Menu.Item>
            <Menu.Item key={"tutorials"} onClick={() => navigate('/tutorials')}>Tutorials</Menu.Item>
          </Menu>
        </Header>
        <Content>
          <div style={{ padding: 24 }}>{props.children}</div>
          {/* {props.children} */}
        </Content>
        {/* <Footer style={{ textAlign: 'center' }}>footer</Footer> */}
      </Layout>
    </Layout>
  );

  const parentLayout = (
    <Layout>
      <Layout>
        <Header style={{ background: '#7595a8', padding: 0 }}>
          <Dropdown overlay={profile} placement="bottomRight" arrow>
            <Avatar style={{ position: 'absolute', right: '25px', top: '15px' }} size={32} icon={<UserOutlined />} />
          </Dropdown>
          <Menu theme="dark"
            mode="horizontal"
            defaultSelectedKeys={['home']}
            style={{ background: '#7595a8', padding: 0, margin: '0px 50px' }}>
            <Menu.Item key={"home"} onClick={() => navigate('/parent/home')}>Home</Menu.Item>
            <Menu.Item key={"complains"} onClick={() => navigate('/parent/complains')}>Complains</Menu.Item>
          </Menu>
        </Header>
        <Content >
          <div style={{ padding: 24 }}>{props.children}</div>
          {/* {props.children} */}
        </Content>
        {/* <Footer style={{ textAlign: 'center' }}>footer</Footer> */}
      </Layout>
    </Layout>
  );

  const studentLayout = (
    <Layout>
      <Layout>
        <Header style={{ background: '#7595a8', padding: 0 }}>
          <Typography style={{ position: 'absolute', right: '120px', top: '0px' }}>
            {user ? user.data.name : null}
          </Typography>
          <Dropdown overlay={profile} placement="bottomRight" arrow>
            <Avatar style={{ position: 'absolute', right: '25px', top: '15px' }} size={32} icon={<UserOutlined />} />
          </Dropdown>
          <Menu theme="dark"
            mode="horizontal"
            defaultSelectedKeys={['home']}
            style={{ background: '#7595a8', padding: 0, margin: '0px 50px' }}>
            <Menu.Item key={"home"} onClick={() => navigate('/student/home')}>Home</Menu.Item>
            <Menu.Item key={"schedule"} onClick={() => navigate('/student/schedule')}>Schedule</Menu.Item>
            <Menu.Item key={"marks"} onClick={() => navigate('/student/marks')}>Marks</Menu.Item>
            <Menu.Item key={"objection"} onClick={() => navigate('/student/objection')}>Marks objection</Menu.Item>
            <Menu.Item key={"assignments"} onClick={() => navigate('/student/assignments')}>Assignments</Menu.Item>
            <Menu.Item key={"library"} onClick={() => navigate('/student/categories')}>Library</Menu.Item>
            <Menu.Item key={"classes"} onClick={() => navigate('/student/classes')}>Tutorials</Menu.Item>
          </Menu>
        </Header>
        <Content>
          <div style={{ padding: 24 }}>{props.children}</div>
          {/* {props.children} */}
        </Content>
        {/* <Footer style={{ textAlign: 'center' }}>footer</Footer> */}
      </Layout>
    </Layout>
  );

  if (!user) {
    return (
      <Layout>
        <Layout>
          <Content>
            <div style={{ padding: 0 }}>{props.children}</div>
          </Content>
        </Layout>
      </Layout>
    );
  }
  else if (!!user && (user.data.role === 0 || user.data.role === 1)) {
    return (
      adminLayout
    );
  }
  else if (!!user && user.data.role === 2) {
    return (
      teacherLayout
    );
  }

  else if (!!user && user.data.role === 3) {
    return (
      parentLayout
    );
  }

  else if (!!user && user.data.role === 4) {
    return (
      studentLayout
    );
  }
}

const mapStateToProps = state => {
  return {
    user: state.userReducer.user,
    complains: state.complainsReducer.complains,
    years: state.archiveReducer.years,
    activeYear: state.archiveReducer.activeYear,
    checkYear: state.archiveReducer.check,
    tags: state.adminsReducer.tags,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    userLogOut: () => {
      dispatch(
        userActions.logOutUser()
      )
    },
    getComplains: () => {
      dispatch(
        complainsActions.getComplains()
      )
    },
    getYears: () => {
      dispatch(
        archiveActions.getYears()
      )
    },
    getActiveYear: () => {
      dispatch(
        archiveActions.getActiveYear()
      )
    },
    getTags: () => {
      dispatch(
        adminActions.getTags()
      )
    },
    changeYearN: (payload) => {
      dispatch(
        archiveActions.changeActiveYear(payload)
      )
    },
    check: () => {
      dispatch(
        archiveActions.checkActiveYear()
      )
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(BasicLayout);