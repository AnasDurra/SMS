import { React, useEffect } from "react";
import { connect } from "react-redux";
import * as actions from '../../redux/Students/actions';
import { Table, Button, Input, Space, PageHeader } from "antd";
import { useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import * as archiveActions from '../../redux/archive/actions';


function Students(props) {
  const navigate = useNavigate();

  useEffect(() => {
    props.getStudents();
    props.check();
  }, [])

  const toDetails = (record) => {
    navigate('/students/' + record.id, { state: record });
  }

  const students = props.students;

  const columns = [
    {
      title: 'Student Name',
      dataIndex: 'name', //which attribute to show from the object
      key: 'studentName', //column id
      sorter: (a, b) => a.name.length - b.name.length,
      sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
        return (
          <div style={{ padding: 8 }}>
            <Input
              style={{ marginBottom: 8, display: 'block' }}
              placeholder="Search For Student"
              value={selectedKeys[0]}
              onChange={(e) => {
                setSelectedKeys(e.target.value ? [e.target.value] : []);
                confirm({ closed: false });
              }}
              onPressEnter={() => {
                confirm();
              }}
              onBlur={() => {
                confirm();
              }}
            />
            <Space>
              <Button
                size="small"
                style={{ width: 90 }}
                type="primary"
                onClick={() => confirm()}
                icon={<SearchOutlined />}
              >
                Search
              </Button>
              <Button
                size="small"
                style={{ width: '90px' }}
                onClick={() => clearFilters({ confirm: true, closed: false })}
              >
                Reset
              </Button>
            </Space>
          </div>
        )
      },
      filterIcon: () => {
        return <SearchOutlined />
      },
      onFilter: (value, record) => {
        return record.name.toLowerCase().includes(value.toLowerCase());
      }
    },
    {
      title: 'Class Name',
      dataIndex: ['class', 'name'],
      key: 'className',
      filters: [
        { text: 'First Grade', value: 'First' },
        { text: 'Second Grade', value: 'Second' },
        { text: 'Third Grade', value: 'Third' },
        { text: 'Fourth Grade', value: 'Fourth' },
        { text: 'Fifth Grade', value: 'Fifth' },
        { text: 'Sixth Grade', value: 'Sixth' },
      ],
      onFilter: (value, record) => record.class.name.indexOf(value) !== -1,
    },
    {
      title: 'Phone Number',
      dataIndex: 'phone_num',
      key: 'phoneNumber',
      width: '20%',
      onCell: (record, rowIndex) => {
        console.log(rowIndex);
      }
    }
  ];
  return (
    <div>
      {/* <PageLabel name='All Students' /> */}
      <PageHeader title='Students' />
      <Table
        rowKey='id'
        columns={columns}
        dataSource={students ?? []}
        onRow={(record, rowIndex) => {
          return {
            onClick: event => toDetails(record)
          };
        }}
      />
      <div style={{ height: '100px' }}></div>
      {props.checkYear ? props.checkYear.result == 1 ?
        <Button
          style={{ position: 'absolute', right: '60px' }}
          type="primary"
          onClick={() => navigate('/student/create')}
        >Add Student</Button>
        : null : null}
      <div style={{ height: '100px' }}></div>
    </div>
  );
}

const mapStateToProps = state => {
  return {
    students: state.studentsReducer.students,
    checkYear: state.archiveReducer.check,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getStudents: () => {
      dispatch(
        actions.getStudents()
      )
    },
    check: () => {
      dispatch(
        archiveActions.checkActiveYear()
      )
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Students);