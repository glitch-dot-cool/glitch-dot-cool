"use client";

import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt, faEnvelope } from "@fortawesome/free-solid-svg-icons";

import { Flex } from "@/design-system/Flex/Flex";

export type ProfileContactProps = {
  location?: string;
  email?: string;
};

export const ProfileContact = ({ location, email }: ProfileContactProps) => {
  return (
    <Flex direction="column" align="center">
      <ContactField>
        {location ? <Icon icon={faMapMarkerAlt} /> : null}
        {location}
      </ContactField>
      <ContactField>
        {email ? <Icon icon={faEnvelope} /> : null}
        {email}
      </ContactField>
    </Flex>
  );
};

const Icon = styled(FontAwesomeIcon)`
  margin-right: 0.5rem;
`;

const ContactField = styled.p`
  white-space: nowrap;
  font-family: var(--font-roboto-mono), monospace;
  font-size: 1.4rem;
`;
