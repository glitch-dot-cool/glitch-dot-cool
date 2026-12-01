"use client";

import styled from "styled-components";

import { Flex } from "@/design-system/Flex/Flex";
import { Form, FormInput, FormTextArea } from "@/design-system/Form/Form";

const FORMSPREE_ACTION = "https://formspree.io/f/mdoplzwq";

export const Contact = () => {
  return (
    <Container direction="column" justify="center" align="center">
      <Form
        title="contact"
        action={FORMSPREE_ACTION}
        method="POST"
        submitText="Send Message"
      >
        <>
          <label htmlFor="name">name</label>
          <FormInput id="name" type="text" name="name" required />
        </>
        <>
          <label htmlFor="_replyto">email</label>
          <FormInput id="_replyto" type="email" name="_replyto" required />
        </>
        <>
          <label htmlFor="body">message</label>
          <FormTextArea id="body" name="body" rows={6} required />
        </>
      </Form>

      <AddressContainer>
        <AddressLine>glitch.cool</AddressLine>
        <AddressLine>12 Dudley Street </AddressLine>
        <AddressLine>Birmingham</AddressLine>
        <AddressLine>B54EA</AddressLine>
        <AddressLine>United Kingdom</AddressLine>
      </AddressContainer>
    </Container>
  );
};

const Container = styled(Flex)`
  margin: 4rem 0rem;
`;

const AddressContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 4rem;
`;

const AddressLine = styled.p`
  font-size: 1.4rem;
  display: block;
`;
