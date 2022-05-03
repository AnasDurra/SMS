import { Button, Table } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as subjectActions from '../../redux/subjects/actions';
import PageLabel from "../../Components/PageLabel";
import NewSubjectModal from "./NewSubjectModal";
import { DeleteOutlined } from "@ant-design/icons";

function Subjects(props) {
    useEffect(() => {
        props.getSubjects();
    }, []);

    let subjects = props.subjects;

    const navigate = useNavigate();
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
      },
      {
        title: 'Delete',
        key: 'subjectDelete',
        width: '40px',
        render: (record) => (
          <DeleteOutlined
            style={{ paddingLeft: '10px' }}
            onClick={() => deleteSubject(record)} />
        )
      }
    ];

    return (
        <div>
            <PageLabel name='All Subjects' />
            <Table
                rowKey='id'
                dataSource={ subjects ?? []}
                columns={columns}
                // pagination={{
                //     defaultPageSize: 4,
                // }}
                // onRow={(record, rowIndex) => {
                //     return {
                //         onClick: event => toDetails(record)
                //     };
                // }}
            />
            <div style={{ height: '60px' }}></div>
            <Button
                style={{ position: 'absolute', right: '60px' }}
                type="primary"
                onClick={() => setIsModalVisible(true)}
            >Add Subject</Button>
            <div style={{ height: '100px' }}></div>

            <NewSubjectModal
                visible={isModalVisible}
                onCreate={onCreate}
                onCancel={() => setIsModalVisible(false)}
            />
        </div>
    );
}

const mapStateToProps = state => {
    return {
      subjects: state.subjectsReducer.subjects,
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
      }
    }
  }

export default connect(mapStateToProps, mapDispatchToProps)(Subjects);