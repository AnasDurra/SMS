import { SearchOutlined } from "@ant-design/icons";
import { Button, Input, PageHeader, Space, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import Spinner from '../../Components/Spinner';
import * as classRoomsActions from './../../redux/classrooms/actions';
import * as archiveActions from '../../redux/archive/actions';
import * as classActions from '../../redux/classes/actions';

function Classrooms(props) {
  const navigate = useNavigate();

  useEffect(() => {
    props.getClassrooms();
    props.check();
    props.getClasses();
  }, [])

  const classRooms = props.classrooms;

  const toDetails = (record) => {
    navigate('/classrooms/' + record.id, { state: record });
  }

  let filterValues = [];

  if (props.classes.length != 0) {
    props.classes.map((c) => {
      let a = c.name.split(" ");
      filterValues = filterValues.concat({
        text: c.name,
        value: a[0]
      })
    });
  }

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'classroomName',
      sorter: (a, b) => a.name.length - b.name.length,
      sortDirections: ['ascend', 'descend', 'ascend'],
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
        return (
          <div style={{ padding: 8 }}>
            <Input
              style={{ marginBottom: 8, display: 'block' }}
              placeholder="Search..."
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
      filters: filterValues,
      onFilter: (value, record) => record.class.name.indexOf(value) !== -1,
    },
    {
      title: 'Capacity',
      dataIndex: 'capacity',
      key: 'capacity',
      width: '20%',
    }
  ];

  return (
    (
      !props.loading ?
        <div>
          <PageHeader title='ClassRooms' />
          <Table
            rowKey="id"
            columns={columns}
            dataSource={classRooms ?? []}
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
              onClick={() => navigate('/classroom/create')}
            >
              Add Classroom
            </Button>
            : null : null}

          <div style={{ height: '180px' }}></div>
        </div>
        : <Spinner />
    )
  );
}

const mapStateToProps = state => {
  return {
    classrooms: state.classroomsReducer.classrooms,
    loading: state.classroomsReducer.loading,
    checkYear: state.archiveReducer.check,
    classes: state.classesReducer.classes,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getClassrooms: () => {
      dispatch(
        classRoomsActions.getCalssrooms()
      )
    },
    check: () => {
      dispatch(
        archiveActions.checkActiveYear()
      )
    },
    getClasses: () => {
      dispatch(
        classActions.getClasses()
      )
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Classrooms);