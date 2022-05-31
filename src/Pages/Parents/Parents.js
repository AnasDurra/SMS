import { PageHeader, Table } from "antd";
import React, { useEffect } from "react";
import PageLabel from './../../Components/PageLabel';
import { connect } from "react-redux";
import * as parentsActions from './../../redux/parents/actions';
import { useNavigate } from "react-router-dom";

const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'parentName', 
      sorter: (a, b) => a.name.length - b.name.length,
      sortDirections: ['ascend', 'descend', 'ascend'] //To prevent going to default
    },
    {
      title: 'Phone Number',
      dataIndex: 'phone_num',
      key: 'phoneNumber',
      width: '20%'
    }
  ];



function Parents (props) {

    const navigate = useNavigate();

    useEffect(() => {
        props.getParents();
    }, []);

    const parents = props.parents;

    const toDetails = (record) => {
        navigate('/parents/' + record.id, {state: record})
    }


    return (
        (parents ? 
            <div>
                {/* <PageLabel name={"Parents"} /> */}
                <PageHeader title='Books' />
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
                <div style={{height: '130px'}}></div>  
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