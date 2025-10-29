import { StackClientApp } from "@stackframe/react";
import { useNavigate } from "react-router-dom";

export const stackClientApp = new StackClientApp({ 
  tokenStore: "cookie", 
  projectId: 'd7e6bdbb-a99f-4d80-becd-8d1559fae354', 
  publishableClientKey: 'pck_6bjep8mswfvk44wfehmbd0jyhdh6j2x9h0sy77wdtysrr',
  redirectMethod: {
    useNavigate,
  }, 
}); 
