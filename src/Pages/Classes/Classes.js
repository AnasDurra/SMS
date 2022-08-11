import { React, useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actions from '../../redux/classes/actions';
import { Table, Button, PageHeader, Input, Space } from "antd";
import { useNavigate } from "react-router-dom";
import NewClassModal from "./NewClassModal";
import { SearchOutlined } from "@ant-design/icons";
import Spinner from "../../Components/Spinner";
import * as archiveActions from '../../redux/archive/actions';

const columns = [
  {
    title: 'Class Name',
    dataIndex: 'name', //which attribute to show from the object
    key: 'className', //column id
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
  }
];

function Classes(props) {

  useEffect(() => {
    props.getClasses();
    props.check();
  }, []);

  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const toDetails = (record) => {
    navigate('/classes/' + record.id, { state: record });
  }

  const onCreate = (values) => {
    props.addClass({ name: values.name, subjects_id: [] });
    setIsModalVisible(false);
  }

  const classes = props.classes;
  return (
    (classes.length !== 0 ?
      <div>
        <PageHeader title='Classes' />
        <Table
          rowKey='id'
          dataSource={classes ?? []}
          columns={columns}
          pagination={{
            defaultPageSize: 4,
          }}
          onRow={(record, rowIndex) => {
            return {
              onClick: event => toDetails(record)
            };
          }}
        />
        <div style={{ height: '60px' }}></div>
        {props.checkYear ? props.checkYear.result == 1 ?
          <Button
            style={{ position: 'absolute', right: '60px' }}
            type="primary"
            onClick={() => setIsModalVisible(true)}
          >Add Class</Button>
          : null : null}
        <div style={{ height: '200px' }}></div>

        <NewClassModal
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
    classes: state.classesReducer.classes,
    checkYear: state.archiveReducer.check,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getClasses: () => {
      dispatch(
        actions.getClasses()
      )
    },
    deleteClass: (payload) => {
      dispatch(
        actions.deleteClass(payload)
      )
    },
    addClass: (payload) => {
      dispatch(
        actions.addClass(payload)
      )
    },
    check: () => {
      dispatch(
        archiveActions.checkActiveYear()
      )
    }
  }

}

export default connect(mapStateToProps, mapDispatchToProps)(Classes);