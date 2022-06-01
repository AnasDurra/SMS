import { PageHeader, Table, Input, Space, Button } from "antd";
import React, { useEffect } from "react";
import PageLabel from './../../Components/PageLabel';
import { connect } from "react-redux";
import * as parentsActions from './../../redux/parents/actions';
import { useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'parentName',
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
    title: 'Phone Number',
    dataIndex: 'phone_num',
    key: 'phoneNumber',
    width: '20%'
  }
];



function Parents(props) {

  const navigate = useNavigate();

  useEffect(() => {
    props.getParents();
  }, []);

  const parents = props.parents;

  const toDetails = (record) => {
    navigate('/parents/' + record.id, { state: record })
  }


  return (
    (parents ?
      <div>
        {/* <PageLabel name={"Parents"} /> */}
        <PageHeader title='Parents' />
        <Table
          rowKey="id"
          columns={columns}
          dataSource={parents}
          onRow={(record, rowIndex) => {
            return {
              onClick: event => toDetails(record)
            };
          }}
        />
        <div style={{ height: '130px' }}></div>
      </div>
      : null)
  );
}

const mapStateToProps = state => {
  return {
    parents: state.parentsReducer.parents,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getParents: () => {
      dispatch(
        parentsActions.getParents()
      )
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Parents);