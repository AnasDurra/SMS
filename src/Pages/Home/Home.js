import { React, useState } from 'react';
import { Layout, Image, Row, Col, Typography, Button } from 'antd';

const { Footer, Content } = Layout;
const { Title, Text } = Typography;


function Home() {
    return ( 
        <Layout>
            <Content>
                <Row>
                    <div className="parent">
                        <img className="image1" src="/school_kids.png" alt="school kids"/>
                        <img className="image2" src="/white_img.jpg" alt="white"/>
                        <img className="image3" src="/white_img.jpg" alt="white"/>
                        <div className="centered">
                            <Typography>
                                <Title style={{color: "#7595a8"}}>Beautiful Website For <br /> Your School</Title>
                                <Text>
                                To keep connected with us please login <br /> with your personal info
                                </Text>
                            </Typography>
                            <div style={{height : '50px'}}/>
                            <Button 
                            type="primary" 
                            size={'large'}
                            block>Log in</Button>
                        </div>
                    </div>
                </Row>
                <Row>
                    <Typography>
                        <Title style={{color: "#7595a8"}}>Welcome <br /> Your School</Title>
                        <Text>
                            To keep connected with us please login <br /> with your personal info
                        </Text>
                    </Typography>
                </Row>
            </Content>
            <Footer>Footer</Footer>
        </Layout>
    );
}

export default Home;

