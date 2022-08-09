import { Button, PageHeader, Table, Input, Space, Row, Col } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import * as subjectActions from '../../redux/subjects/actions';
import NewSubjectModal from "./NewSubjectModal";
import UpdateSubjectModal from "./UpdateSubjectModal";
import { DeleteOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import Spinner from "../../Components/Spinner";
import * as archiveActions from '../../redux/archive/actions';

function Subjects(props) {
  useEffect(() => {
    props.getSubjects();
    props.check();
  }, []);

  let subjects = props.subjects;

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
  const [recordToUpdate, setRecordToUpdate] = useState(null);

  const onCreate = (values) => {
    props.addSubject({
      name: values.name,
    });
    setIsModalVisible(false);
  }

  const deleteSubject = (record) => {
    props.deleteSubject({
      id: record.id
    });
  }

  const onUpdate = (values) => {
    console.log(values);
    console.log(recordToUpdate);
    props.updateSubject({
      id: recordToUpdate.id,
      name: values.name
    });
    setIsUpdateModalVisible(false);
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
      title: 'Actions',
      key: 'subjectActions',
      width: '40px',
      render: (record) => (
        <Row>
          <Col span={12}>
            {props.checkYear ? props.checkYear.result == 1 ?
              <DeleteOutlined
                style={{ paddingLeft: '10px' }}
                onClick={() => deleteSubject(record)} />
              : null : null}
          </Col>
          <Col span={12}>
            {props.checkYear ? props.checkYear.result == 1 ?
              <EditOutlined
                style={{ paddingLeft: '15px' }}
                onClick={() => {
                  setRecordToUpdate(record);
                  setIsUpdateModalVisible(true);
                }}
              />
              : null : null}
          </Col>

        </Row>

      )
    }
  ];

  return (
    (subjects.length !== 0 ?
      <div>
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

        <UpdateSubjectModal
          visible={isUpdateModalVisible}
          onUpdate={onUpdate}
          onCancel={() => {
            setRecordToUpdate(null);
            setIsUpdateModalVisible(false);
          }}
          record={recordToUpdate}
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
    updateSubject: (payload) => {
      dispatch(
        subjectActions.updateSubject(payload)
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