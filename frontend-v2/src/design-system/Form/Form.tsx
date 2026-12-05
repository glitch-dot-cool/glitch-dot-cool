"use client";

import { Children, type ReactNode } from "react";
import styled from "styled-components";

import { Button } from "@/design-system/Button/Button";
import { Title } from "@/design-system/Title/Title";

export type FormProps = {
  action: string;
  method: "POST";
  submitText: string;
  children: ReactNode;
  title?: string;
};

export const Form = ({
  action,
  method,
  title,
  submitText,
  children,
}: FormProps) => {
  return (
    <StyledForm action={action} method={method}>
      {title ? <Title>{title}</Title> : null}

      {Children.map(children, (child) => {
        return <FormGroup>{child}</FormGroup>;
      })}

      <FormGroup>
        <Button>{submitText}</Button>
      </FormGroup>
    </StyledForm>
  );
};

const StyledForm = styled.form`
  width: 75%;
  margin-top: 6rem;

  label {
    color: ${(props) => props.theme.colors.scale_1};
    font-weight: 500;
  }

  input,
  textarea {
    display: block;
    padding: 1rem 1rem;
    border: none;
    color: ${(props) => props.theme.colors.scale_2};
    transition: 0.2s ease all;
    font-family: var(--font-roboto-mono), monospace;
  }

  input {
    font-size: 1.5rem;
  }

  textarea {
    font-size: 1.3rem;
  }

  @media only screen and (min-width: 900px) {
    width: 50%;
  }
`;

export const FormInput = styled.input`
  width: 100%;
  background-color: ${(props) => props.theme.colors.scale_6};
  border: none;
  font-size: 2.4rem;

  &:focus {
    outline: none;
    border-bottom: 3px solid ${(props) => props.theme.colors.valid};
  }

  &:focus:invalid {
    outline: none;
    border-bottom: 3px solid ${(props) => props.theme.colors.invalid};
  }
`;

export const FormTextArea = styled.textarea`
  width: 100%;
  background-color: ${(props) => props.theme.colors.scale_6};
  font-size: 2rem;
  resize: none;

  &:focus {
    outline: none;
    border-bottom: 3px solid ${(props) => props.theme.colors.valid};
  }

  &:focus:invalid {
    outline: none;
    border-bottom: 3px solid ${(props) => props.theme.colors.invalid};
  }
`;

const FormGroup = styled.div`
  &:not(:last-child) {
    margin-bottom: 2rem;
  }
`;
