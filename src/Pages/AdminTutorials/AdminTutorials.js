import { PageHeader, Table, Input, Space, Button } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as classesActions from '../../redux/classes/actions';
import * as archiveActions from '../../redux/archive/actions';
import { SearchOutlined } from "@ant-design/icons";
import Spinner from "../../Components/Spinner";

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

function AdminTutorials(props) {

    useEffect(() => {
        props.getClasses();
        props.check();
    }, []);

    const navigate = useNavigate();
    const classes = props.classes;

    const toDetails = (record) => {
        console.log(record);
        navigate('/tutorial/' + record.id, { state: record });
    }


    return (
        (!props.loading ?
            <div>
                <PageHeader title='Tutorials' />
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
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        checkYear: state.archiveReducer.check,
        loading: state.classesReducer.loading,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
                classesActions.getClasses()
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        }
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(AdminTutorials);