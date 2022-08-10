import { SearchOutlined } from "@ant-design/icons";
import { Button, Input, PageHeader, Space, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as archiveActions from '../../redux/archive/actions';
import * as classesActions from '../../redux/classes/actions';


const classesColumns = [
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

function Certificates(props) {

    useEffect(() => {
        props.getClasses();
        // props.check();
    }, []);

    const navigate = useNavigate();

    const classes = props.classes


    const toDetails = (record) => {
        console.log(record);
        navigate('/certificates/class/' + record.id, { state: record });
    }


    return (
        <div>
            <PageHeader title='Certificates' />
            <Table
                rowKey='id'
                dataSource={classes ?? []}
                columns={classesColumns}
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

export default connect(mapStateToProps, mapDispatchToProps)(Certificates);