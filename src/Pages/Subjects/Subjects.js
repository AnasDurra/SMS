import { Button, PageHeader, Table, Input, Space } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import * as subjectActions from '../../redux/subjects/actions';
import NewSubjectModal from "./NewSubjectModal";
import { DeleteOutlined, SearchOutlined } from "@ant-design/icons";
import Spinner from "../../Components/Spinner";
import * as archiveActions from '../../redux/archive/actions';

function Subjects(props) {
  useEffect(() => {
    props.getSubjects();
    props.check();
  }, []);

  let subjects = props.subjects;

  const [isModalVisible, setIsModalVisible] = useState(false);

  const onCreate = (values) => {
    props.addSubject({
      name: values.name,
      subfields_name: []
    });
    setIsModalVisible(false);
  }

  const deleteSubject = (record) => {
    props.deleteSubject({
      id: record.id
    });
  }

  const columns = [
    {
      title: 'Subject Name',
      dataIndex: 'name',
      key: 'subjectName',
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
      title: 'Delete',
      key: 'subjectDelete',
      width: '40px',
      render: (record) => (
        <div>
          {props.checkYear ? props.checkYear.result == 1 ?
            <DeleteOutlined
              style={{ paddingLeft: '10px' }}
              onClick={() => deleteSubject(record)} />
            : null : null}
        </div>

      )
    }
  ];

  return (
    (subjects ?
      <div>
        {/* <PageLabel name='All Subjects' /> */}
        <PageHeader title='Subjects' />
        <Table
          rowKey='id'
          dataSource={subjects ?? []}
          columns={columns}
          pagination={{
            defaultPageSize: 10,
          }}
        />
        <div style={{ height: '60px' }}></div>
        {props.checkYear ? props.checkYear.result == 1 ?
          <Button
            style={{ position: 'absolute', right: '60px' }}
            type="primary"
            onClick={() => setIsModalVisible(true)}
          >Add Subject</Button>
          : null : null}
        <div style={{ height: '150px' }}></div>

        <NewSubjectModal
          visible={isModalVisible}
          onCreate={onCreate}
          onCancel={() => setIsModalVisible(false)}
        />
      </div>
      : <Spinner />)
  );
}

const mapStateToProps = state => {
  return {
    subjects: state.subjectsReducer.subjects,
    checkYear: state.archiveReducer.check,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getSubjects: () => {
      dispatch(
        subjectActions.getSubjects()
      )
    },
    addSubject: (payload) => {
      dispatch(
        subjectActions.addSubject(payload)
      )
    },
    deleteSubject: (payload) => {
      dispatch(
        subjectActions.deleteSubject(payload)
      )
    },
    check: () => {
      dispatch(
        archiveActions.checkActiveYear()
      )
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Subjects);