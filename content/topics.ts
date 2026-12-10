/** Topic groups, in the order they show on the site. A topic joins one with
 *  its `group` field; inside a group, topics run by `order`. */
export const topicGroups = [
  { id: "csharp", name: "C# Language" },
  { id: "dotnet", name: ".NET Platform" },
  { id: "web", name: "How the Web Works" },
  { id: "sign-in", name: "Sign-in Protocols" },
  { id: "identity", name: "Identity Platforms" },
  { id: "azure", name: "Azure" },
  { id: "ai", name: "AI and MCP" },
  { id: "design", name: "Software Design" },
  { id: "infra", name: "Infrastructure" },
  { id: "misc", name: "Misc" },
] as const;

export type TopicGroupId = (typeof topicGroups)[number]["id"];

export type Topic = {
  id: string;
  group: TopicGroupId;
  name: string;
  blurb: string;
  order: number;
  /** Tint for the hero's "Writing about" chip. Every topic needs one — the
   *  chip row is generated from this list, so a new topic appears there
   *  automatically. */
  chip: { bg: string; fg: string };
  /** Outside reading worth keeping. Optional: the rail entry and the
   *  /notes/<topic>/links page appear only for topics that have some. */
  links?: { label: string; href: string }[];
};

export const topics: Topic[] = [
  {
    id: "csharp",
    group: "csharp",
    name: "C#",
    blurb: "Language semantics — memory, async, immutability.",
    order: 1,
    chip: { bg: "#ede4f2", fg: "#5a1c6b" },
  },
  {
    id: "csharp-14",
    group: "csharp",
    name: "C# 14",
    blurb: "What the newest language version actually changes.",
    order: 1.2,
    chip: { bg: "#f9e6f1", fg: "#7c1f5c" },
    links: [
      {
        label: "C# 14 skill path",
        href: "https://app.pluralsight.com/paths/skill/c-14",
      },
    ],
  },
  {
    id: "dotnet",
    group: "dotnet",
    name: ".NET",
    blurb: "ASP.NET, EF Core and the Azure pieces around them.",
    order: 2,
    chip: { bg: "#e6e3f6", fg: "#3f2199" },
  },
  {
    id: "docker",
    group: "infra",
    name: "Docker",
    blurb: "Images, layers, Compose and the .NET build story.",
    order: 3,
    chip: { bg: "#e2e9f7", fg: "#14479e" },
  },
  {
    id: "database",
    group: "infra",
    name: "Database",
    blurb: "Database in depth with Entity Framework Core and SQL Server.",
    order: 4,
    chip: { bg: "#f7ecdb", fg: "#8a5400" },
  },
  {
    id: "networking",
    group: "web",
    name: "Networking",
    blurb: "What happens between a request and a response.",
    order: 2.74,
    chip: { bg: "#e0efeb", fg: "#0b5a4e" },
    links: [
      {
        label: "Networking Fundamentals: How data moves through the Internet",
        href: "https://www.practicalnetworking.net/index/networking-fundamentals-how-data-moves-through-the-internet/",
      },
      {
        label: "Why do we need the MAC address when the IP can serve its purpose?",
        href: "https://www.quora.com/Why-do-we-need-the-MAC-address-when-the-IP-can-serve-its-purpose-In-LANs-that-don-t-have-routers-why-do-we-need-to-assign-IPs-that-arent-MAC-sufficient-locally",
      },
      { label: "RFC 9293: Transmission Control Protocol", href: "https://www.rfc-editor.org/rfc/rfc9293" },
      { label: "Test-NetConnection (PowerShell)", href: "https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection" },
      { label: "Get-NetTCPConnection (PowerShell)", href: "https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection" },
      { label: "Wireshark User's Guide", href: "https://www.wireshark.org/docs/wsug_html_chunked/" },
      { label: "RFC 1918: Address allocation for private internets", href: "https://www.rfc-editor.org/rfc/rfc1918" },
      { label: "What are dev tunnels?", href: "https://learn.microsoft.com/en-us/azure/developer/dev-tunnels/overview" },
      { label: "Resolve-DnsName (PowerShell)", href: "https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname" },
      { label: "Map a custom domain to App Service", href: "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain" },
      { label: "Network security groups overview", href: "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview" },
      { label: "Windows Firewall overview", href: "https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/" },
    ],
  },
  {
    id: "system-design",
    group: "design",
    name: "System design",
    blurb: "Boundaries, messaging and failure modes.",
    order: 6,
    chip: { bg: "#f6e6e4", fg: "#8d3230" },
  },
  {
    id: "dotnet-web-api",
    group: "dotnet",
    name: ".NET Web API",
    blurb: "Building HTTP APIs — routing, binding, middleware, auth.",
    order: 2.5,
    chip: { bg: "#e4e7f7", fg: "#26307a" },
  },
  {
    id: "dotnet-inside",
    group: "dotnet",
    name: ".NET Inside",
    blurb: "The runtime underneath — CLR, GC, assemblies, hosting.",
    order: .5,
    chip: { bg: "#e4efe0", fg: "#2f5720" },
  },
  {
    id: "csharp-collections",
    group: "csharp",
    name: "C# Collections",
    blurb: "Iteration from first principles — foreach, yield, LINQ, laziness.",
    order: 1.6,
    chip: { bg: "#fae9ec", fg: "#9b1c3d" },
  },
  {
    id: "csharp-concurrency",
    group: "csharp",
    name: "Concurrency in C#",
    blurb: "Threads, tasks, async and locks — and what actually runs at the same time.",
    order: 1.3,
    chip: { bg: "#ebeedd", fg: "#4f5a17" },
  },
  {
    id: "design-patterns",
    group: "design",
    name: "Design Patterns",
    blurb: "The classic patterns, in C# — and when not to reach for them.",
    order: 1.4,
    chip: { bg: "#f2e9df", fg: "#7a4a1c" },
  },
  {
    id: "dotnet-io",
    group: "dotnet",
    name: ".NET I/O",
    blurb: "Files, streams, and everything that crosses a process boundary.",
    order: 2.6,
    chip: { bg: "#eae6f0", fg: "#4c3470" },
  },
  {
    id: "jwt",
    group: "sign-in",
    name: "JWT",
    blurb: "What is actually in a token, how a server must check it, the classic attacks, and issuing and checking tokens in ASP.NET Core.",
    order: 2.78,
    chip: { bg: "#f2ead9", fg: "#6b4a05" },
    links: [
      { label: "RFC 7519: JSON Web Token (JWT)", href: "https://datatracker.ietf.org/doc/html/rfc7519" },
      { label: "RFC 7515: JSON Web Signature (JWS)", href: "https://datatracker.ietf.org/doc/html/rfc7515" },
      { label: "RFC 7516: JSON Web Encryption (JWE)", href: "https://datatracker.ietf.org/doc/html/rfc7516" },
      { label: "RFC 7517: JSON Web Key (JWK)", href: "https://datatracker.ietf.org/doc/html/rfc7517" },
      { label: "RFC 7518: JSON Web Algorithms (JWA)", href: "https://datatracker.ietf.org/doc/html/rfc7518" },
      { label: "RFC 8725: JSON Web Token Best Current Practices", href: "https://datatracker.ietf.org/doc/html/rfc8725" },
      { label: "IANA JSON Web Token Claims registry", href: "https://www.iana.org/assignments/jwt/jwt.xhtml" },
      { label: "Access token claims reference (Microsoft identity platform)", href: "https://learn.microsoft.com/en-us/entra/identity-platform/access-token-claims-reference" },
      { label: "Signing key rollover in the Microsoft identity platform", href: "https://learn.microsoft.com/en-us/entra/identity-platform/signing-key-rollover" },
      { label: "Configure JWT bearer authentication in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/configure-jwt-bearer-authentication" },
      { label: "JsonWebTokenHandler class", href: "https://learn.microsoft.com/en-us/dotnet/api/microsoft.identitymodel.jsonwebtokens.jsonwebtokenhandler" },
      { label: "TokenValidationParameters class", href: "https://learn.microsoft.com/en-us/dotnet/api/microsoft.identitymodel.tokens.tokenvalidationparameters" },
      { label: "OWASP JSON Web Token Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html" },
    ],
  },
  {
    id: "oauth",
    group: "sign-in",
    name: "OAuth 2.0 and OpenID Connect",
    blurb: "How an app gets permission without a password: every flow traced request by request, PKCE, OpenID Connect, a toy authorization server, then Microsoft Entra.",
    order: 2.785,
    chip: { bg: "#e8e9f4", fg: "#2f3a7a" },
    links: [
      { label: "RFC 6749: The OAuth 2.0 Authorization Framework", href: "https://datatracker.ietf.org/doc/html/rfc6749" },
      { label: "RFC 6750: Bearer token usage", href: "https://datatracker.ietf.org/doc/html/rfc6750" },
      { label: "The OAuth 2.1 Authorization Framework (draft)", href: "https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/" },
      { label: "OAuth 2.1 at oauth.net", href: "https://oauth.net/2.1/" },
      { label: "RFC 7636: PKCE", href: "https://datatracker.ietf.org/doc/html/rfc7636" },
      { label: "RFC 8252: OAuth 2.0 for native apps", href: "https://datatracker.ietf.org/doc/html/rfc8252" },
      { label: "RFC 9700: OAuth 2.0 Security Best Current Practice", href: "https://datatracker.ietf.org/doc/html/rfc9700" },
      { label: "RFC 9068: JWT profile for OAuth 2.0 access tokens", href: "https://datatracker.ietf.org/doc/html/rfc9068" },
      { label: "OpenID Connect Core 1.0", href: "https://openid.net/specs/openid-connect-core-1_0.html" },
      { label: "OWASP OAuth 2.0 Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html" },
      { label: "OAuth 2.0 and OpenID Connect protocols on the Microsoft identity platform", href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols" },
      { label: "OAuth 2.0 authorization code flow (Microsoft)", href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow" },
      { label: "Public and confidential client apps", href: "https://learn.microsoft.com/en-us/entra/identity-platform/msal-client-applications" },
      { label: "Scopes and permissions in the Microsoft identity platform", href: "https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc" },
      { label: "Access tokens in the Microsoft identity platform", href: "https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens" },
      { label: "Refresh tokens in the Microsoft identity platform", href: "https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens" },
      { label: "RFC 7009: OAuth 2.0 Token Revocation", href: "https://datatracker.ietf.org/doc/html/rfc7009" },
      { label: "RFC 7662: OAuth 2.0 Token Introspection", href: "https://datatracker.ietf.org/doc/html/rfc7662" },
      { label: "RFC 8628: OAuth 2.0 Device Authorization Grant", href: "https://datatracker.ietf.org/doc/html/rfc8628" },
      { label: "RFC 9449: OAuth 2.0 Demonstrating Proof of Possession (DPoP)", href: "https://datatracker.ietf.org/doc/html/rfc9449" },
      { label: "OpenID Connect Discovery 1.0", href: "https://openid.net/specs/openid-connect-discovery-1_0.html" },
      { label: "OpenID Connect RP-Initiated Logout", href: "https://openid.net/specs/openid-connect-rpinitiated-1_0.html" },
      { label: "OpenID Connect on the Microsoft identity platform", href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc" },
      { label: "OAuth 2.0 client credentials flow (Microsoft)", href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow" },
      { label: "OAuth 2.0 device authorization grant (Microsoft)", href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-device-code" },
      { label: "Web app that calls web APIs (Microsoft identity platform)", href: "https://learn.microsoft.com/en-us/entra/identity-platform/scenario-web-app-call-api-overview" },
      { label: "Protected web API scenario (Microsoft identity platform)", href: "https://learn.microsoft.com/en-us/entra/identity-platform/scenario-protected-web-api-overview" },
      { label: "Microsoft.Identity.Web documentation", href: "https://learn.microsoft.com/en-us/entra/msal/dotnet/microsoft-identity-web/" },
    ],
  },
  {
    id: "mcp-oauth",
    group: "sign-in",
    name: "OAuth for MCP Servers",
    blurb: "Protected resource metadata, client registration with DCR and CIMD, PKCE, resource indicators, token exchange and on-behalf-of, and why tokens are never passed through.",
    order: 2.79,
    chip: { bg: "#ece6f2", fg: "#56307a" },
    links: [
      { label: "MCP specification 2026-07-28: Authorization", href: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization" },
      { label: "MCP specification 2026-07-28: Client registration", href: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration" },
      { label: "MCP specification 2026-07-28: Security considerations", href: "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations" },
      { label: "MCP specification 2026-07-28: Key changes", href: "https://modelcontextprotocol.io/specification/2026-07-28/changelog" },
      { label: "MCP security best practices (2026-07-28)", href: "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices" },
      { label: "RFC 9728: OAuth 2.0 Protected Resource Metadata", href: "https://datatracker.ietf.org/doc/html/rfc9728" },
      { label: "RFC 8414: OAuth 2.0 Authorization Server Metadata", href: "https://datatracker.ietf.org/doc/html/rfc8414" },
      { label: "RFC 7591: OAuth 2.0 Dynamic Client Registration", href: "https://datatracker.ietf.org/doc/html/rfc7591" },
      { label: "OAuth Client ID Metadata Document (draft)", href: "https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/" },
      { label: "RFC 9207: OAuth 2.0 Authorization Server Issuer Identification", href: "https://datatracker.ietf.org/doc/html/rfc9207" },
      { label: "RFC 8707: Resource Indicators for OAuth 2.0", href: "https://datatracker.ietf.org/doc/html/rfc8707" },
      { label: "RFC 8693: OAuth 2.0 Token Exchange", href: "https://datatracker.ietf.org/doc/html/rfc8693" },
      { label: "Microsoft identity platform and OAuth 2.0 On-Behalf-Of flow", href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow" },
      { label: "Microsoft.Identity.Web: call APIs from web APIs", href: "https://learn.microsoft.com/en-us/entra/msidweb/call-downstream-apis/from-web-apis" },
      { label: "Configure MCP server authorization in App Service", href: "https://learn.microsoft.com/en-us/azure/app-service/configure-authentication-mcp" },
      { label: "OWASP SSRF Prevention Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html" },
      { label: "MCP C# SDK", href: "https://github.com/modelcontextprotocol/csharp-sdk" },
    ],
  },
  {
    id: "passwords-mfa-passkeys",
    group: "sign-in",
    name: "Passwords, MFA and Passkeys",
    blurb: "How a person proves who they are: storing and checking passwords, TOTP built by hand, phishing resistance, passkeys in ASP.NET Core, and recovery.",
    order: 2.795,
    chip: { bg: "#f0ebe2", fg: "#6a4b1c" },
    links: [
      { label: "NIST SP 800-63B-4: Authentication and authenticator management", href: "https://pages.nist.gov/800-63-4/sp800-63b.html" },
      { label: "OWASP Multifactor Authentication Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html" },
      { label: "OWASP Forgot Password Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html" },
      { label: "W3C Web Authentication Level 3", href: "https://www.w3.org/TR/webauthn-3/" },
      { label: "Web Authentication API (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API" },
      { label: "FIDO Alliance: Passkeys", href: "https://fidoalliance.org/passkeys/" },
      { label: "Enable WebAuthn passkeys in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/passkeys/?view=aspnetcore-10.0" },
      { label: "Implement passkeys in Blazor Web Apps", href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/passkeys/blazor?view=aspnetcore-10.0" },
      { label: "Edge DevTools: Emulate authenticators and debug WebAuthn", href: "https://learn.microsoft.com/en-us/microsoft-edge/devtools/webauthn/" },
      { label: "Microsoft Entra authentication overview", href: "https://learn.microsoft.com/en-us/entra/identity/authentication/overview-authentication" },
      { label: "Security defaults in Microsoft Entra ID", href: "https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults" },
      { label: "Passkeys (FIDO2) authentication method in Microsoft Entra ID", href: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2" },
      { label: "Conditional Access authentication strengths", href: "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths" },
      { label: "External ID: Sign in with passkeys", href: "https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-sign-in-with-passkey" },
      { label: "OWASP Authentication Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html" },
      { label: "OWASP Credential Stuffing Prevention Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html" },
      { label: "RFC 4226: HOTP", href: "https://datatracker.ietf.org/doc/html/rfc4226" },
      { label: "RFC 6238: TOTP", href: "https://datatracker.ietf.org/doc/html/rfc6238" },
      { label: "Have I Been Pwned API v3", href: "https://haveibeenpwned.com/API/v3" },
      { label: "Configure ASP.NET Core Identity", href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-configuration" },
      { label: "Account confirmation and password recovery in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/accconfirm" },
      { label: "Enable QR code generation for TOTP authenticator apps in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-enable-qrcodes" },
      { label: "Multi-factor authentication in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/mfa" },
      { label: "Rate limiting middleware in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit" },
    ],
  },
  {
    id: "http",
    group: "web",
    name: "HTTP and the Web",
    blurb: "Requests, responses, status codes, cookies, CORS and HTTPS: the language every API speaks.",
    order: 2.75,
    chip: { bg: "#e6eef8", fg: "#1d4f8a" },
    links: [
      { label: "An overview of HTTP (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview" },
      { label: "HTTP messages (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages" },
      { label: "RFC 9110: HTTP Semantics", href: "https://www.rfc-editor.org/rfc/rfc9110" },
      { label: "HTTP response status codes (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" },
      { label: "HTTP headers reference (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers" },
      { label: "Using HTTP cookies (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies" },
      { label: "Cross-Origin Resource Sharing (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" },
      { label: "Enable CORS in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/cors" },
      { label: "Enforce HTTPS in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/enforcing-ssl" },
      { label: "Evolution of HTTP (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP" },
      { label: "Using server-sent events (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events" },
      { label: "Configure ASP.NET Core to work with proxy servers and load balancers", href: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer" },
      { label: "Inspect network activity (Edge DevTools)", href: "https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/" },
      { label: "Use .http files in Visual Studio", href: "https://learn.microsoft.com/en-us/aspnet/core/test/http-files" },
    ],
  },
  {
    id: "cryptography",
    group: "web",
    name: "Cryptography for Developers",
    blurb: "Encoding, hashing, HMAC, encryption, signatures, certificates and TLS, up to building a JWT by hand.",
    order: 2.77,
    chip: { bg: "#f3e6ea", fg: "#7a2240" },
    links: [
      { label: "Overview of encryption, signatures and hash algorithms in .NET", href: "https://learn.microsoft.com/en-us/dotnet/standard/security/cryptographic-services" },
      { label: ".NET cryptography model", href: "https://learn.microsoft.com/en-us/dotnet/standard/security/cryptography-model" },
      { label: "Introduction to character encoding in .NET", href: "https://learn.microsoft.com/en-us/dotnet/standard/base-types/character-encoding-introduction" },
      { label: "RFC 4648: Base16, Base32 and Base64 encodings", href: "https://datatracker.ietf.org/doc/html/rfc4648" },
      { label: "RandomNumberGenerator class", href: "https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.randomnumbergenerator" },
      { label: "OWASP Password Storage Cheat Sheet", href: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" },
      { label: "Hash passwords in ASP.NET Core", href: "https://learn.microsoft.com/en-us/aspnet/core/security/data-protection/consumer-apis/password-hashing" },
      { label: "RFC 2104: HMAC", href: "https://datatracker.ietf.org/doc/html/rfc2104" },
      { label: "AesGcm class", href: "https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.aesgcm" },
      { label: "About Azure Key Vault keys, secrets and certificates", href: "https://learn.microsoft.com/en-us/azure/key-vault/general/about-keys-secrets-certificates" },
      { label: "Signing key rollover in the Microsoft identity platform", href: "https://learn.microsoft.com/en-us/entra/identity-platform/signing-key-rollover" },
      { label: "Transport Layer Security (MDN)", href: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security" },
      { label: "RFC 8446: TLS 1.3", href: "https://datatracker.ietf.org/doc/html/rfc8446" },
      { label: "RFC 7519: JSON Web Token", href: "https://datatracker.ietf.org/doc/html/rfc7519" },
      { label: "jwt.ms: Microsoft's token decoder", href: "https://jwt.ms" },
      { label: "CyberChef", href: "https://gchq.github.io/CyberChef/" },
    ],
  },
  {
    id: "azure-identity",
    group: "identity",
    name: "Azure Identity",
    blurb: "Who is calling, and how the token proving it gets there.",
    order: 2.8,
    chip: { bg: "#e3eef0", fg: "#0e5566" },
  },
  {
    id: "customer-identity",
    group: "identity",
    name: "Customer Identity",
    blurb: "People signing in to an API you build: Entra External ID, your own scopes and roles, and your data in the token.",
    order: 2.85,
    chip: { bg: "#e4f0e8", fg: "#1f5e3a" },
    links: [
      {
        label: "What is Microsoft Entra ID?",
        href: "https://learn.microsoft.com/en-us/entra/fundamentals/whatis",
      },
      {
        label: "External ID overview",
        href: "https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview",
      },
      {
        label: "Workforce and external tenant configurations",
        href: "https://learn.microsoft.com/en-us/entra/external-id/tenant-configurations",
      },
      {
        label: "External ID in external tenants (customer identity)",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/overview-customers-ciam",
      },
      {
        label: "Features supported in external tenants",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/concept-supported-features-customers",
      },
      {
        label: "External ID pricing",
        href: "https://learn.microsoft.com/en-us/entra/external-id/external-identities-pricing",
      },
      {
        label: "What is B2B collaboration?",
        href: "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b",
      },
      {
        label: "Application model of the Microsoft identity platform",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/application-model",
      },
      {
        label: "Application and service principal objects",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/app-objects-and-service-principals",
      },
      {
        label: "Public and confidential client applications",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/msal-client-applications",
      },
      {
        label: "Configure an app to expose a web API",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-expose-web-apis",
      },
      {
        label: "Protected web API: overview",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/scenario-protected-web-api-overview",
      },
      {
        label: "Permissions and consent overview",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview",
      },
      {
        label: "Add app roles and get them from a token",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/howto-add-app-roles-in-apps",
      },
      {
        label: "OAuth 2.0 and OpenID Connect on the Microsoft identity platform",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols",
      },
      {
        label: "OAuth 2.0 authorization code flow",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow",
      },
      {
        label: "OAuth 2.0 client credentials flow",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow",
      },
      {
        label: "Access tokens",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens",
      },
      {
        label: "ID tokens",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/id-tokens",
      },
      {
        label: "Refresh tokens",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens",
      },
      {
        label: "Custom authentication extensions overview",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/custom-extension-overview",
      },
      {
        label: "Just-in-time password migration (external tenants)",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-migrate-passwords-just-in-time",
      },
      {
        label: "Register an application",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app",
      },
      {
        label: "App manifest reference",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/reference-microsoft-graph-app-manifest",
      },
      {
        label: "Access token claims reference",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/access-token-claims-reference",
      },
      {
        label: "ID token claims reference",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/id-token-claims-reference",
      },
      {
        label: "Secure applications and APIs by validating claims",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/claims-validation",
      },
      {
        label: "Scopes and permissions (OpenID Connect scopes, .default)",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc",
      },
      {
        label: "The application consent experience",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/application-consent-experience",
      },
      {
        label: "Configure how users consent to applications",
        href: "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent",
      },
      {
        label: "Grant tenant-wide admin consent",
        href: "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent",
      },
      {
        label: "Configure a client app to access a web API",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-access-web-apis",
      },
      {
        label: "Redirect URI (reply URL) restrictions",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/reply-url",
      },
      {
        label: "Client ID Metadata Documents in Microsoft Entra ID (preview)",
        href: "https://learn.microsoft.com/en-us/entra/agent-id/client-id-metadata-documents",
      },
      {
        label: "Configure JWT bearer authentication in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/configure-jwt-bearer-authentication",
      },
      {
        label: "Protected web API: verify scopes and app roles",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/scenario-protected-web-api-verification-scope-app-roles",
      },
      {
        label: "Create an external tenant",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-create-external-tenant-portal",
      },
      {
        label: "Create a sign-up and sign-in user flow",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-user-flow-sign-up-sign-in-customers",
      },
      {
        label: "Authentication methods and identity providers for customers",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/concept-authentication-methods-customers",
      },
      {
        label: "Use app roles in external tenants",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-use-app-roles-customers",
      },
      {
        label: "Custom claims provider overview",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/custom-claims-provider-overview",
      },
      {
        label: "Custom claims provider reference",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/custom-claims-provider-reference",
      },
      {
        label: "Migrate users and credentials to External ID",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-migrate-users",
      },
      {
        label: "External ID service limits",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/reference-service-limits",
      },
      {
        label: "OpenID Connect federation in external tenants",
        href: "https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-custom-oidc-federation-customers",
      },
      {
        label: "SAML/WS-Fed identity provider federation",
        href: "https://learn.microsoft.com/en-us/entra/external-id/direct-federation",
      },
      {
        label: "Call an API from a daemon app (external tenants)",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-daemon-app-call-api?pivots=external",
      },
      {
        label: "Certificate credentials",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/certificate-credentials",
      },
      {
        label: "Revoke a user's sign-in sessions (Microsoft Graph)",
        href: "https://learn.microsoft.com/en-us/graph/api/user-revokesigninsessions",
      },
      {
        label: "Signing key rollover",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/signing-key-rollover",
      },
      {
        label: "Microsoft Entra ID and data residency",
        href: "https://learn.microsoft.com/en-us/entra/fundamentals/data-residency",
      },
      {
        label: "Microsoft Entra authentication and authorization error codes (AADSTS)",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes",
      },
    ],
  },
  {
    id: "azure-queue-storage",
    group: "azure",
    name: "Azure Queue Storage",
    blurb: "Messages, visibility timeouts and at-least-once delivery.",
    order: 2.7,
    chip: { bg: "#e0edf7", fg: "#0f5a86" },
  },
  {
    id: "azure-fundamentals",
    group: "azure",
    name: "Azure Fundamentals",
    blurb: "What a cloud is, how Azure is organized, how it bills you (and how to pay less), and the map of its services.",
    order: 2.65,
    chip: { bg: "#e1ecf4", fg: "#1b4f72" },
    links: [
      {
        label: "Describe cloud concepts (Microsoft Learn training path)",
        href: "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/",
      },
      {
        label: "Shared responsibility in the cloud",
        href: "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility",
      },
      {
        label: "Organize your Azure resources effectively",
        href: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-setup-guide/organize-resources",
      },
      {
        label: "What are management groups?",
        href: "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview",
      },
      {
        label: "Multitenant organization capabilities in Microsoft Entra ID",
        href: "https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/overview",
      },
      {
        label: "What is Microsoft Entra B2B collaboration?",
        href: "https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b",
      },
      {
        label: "What is cross-tenant synchronization?",
        href: "https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview",
      },
      {
        label: "Transfer an Azure subscription to a different Microsoft Entra directory",
        href: "https://learn.microsoft.com/en-us/azure/role-based-access-control/transfer-subscription",
      },
      {
        label: "Understand scope for Azure RBAC",
        href: "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview",
      },
      {
        label: "Define your naming convention",
        href: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/resource-naming",
      },
      {
        label: "Use tags to organize your Azure resources",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources",
      },
      {
        label: "Lock your Azure resources",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources",
      },
      {
        label: "Azure subscription and service limits",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits",
      },
      {
        label: "Azure App Service plans",
        href: "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans",
      },
      {
        label: "Scale up an app in Azure App Service",
        href: "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up",
      },
      {
        label: "Set up staging environments in Azure App Service",
        href: "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots",
      },
      {
        label: "Dedicated hosting plans for Azure Functions",
        href: "https://learn.microsoft.com/en-us/azure/azure-functions/dedicated-plan",
      },
      {
        label: "What are availability zones?",
        href: "https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview",
      },
      {
        label: "Azure region pairs and nonpaired regions",
        href: "https://learn.microsoft.com/en-us/azure/reliability/cross-region-replication-azure",
      },
      {
        label: "List of Azure regions",
        href: "https://learn.microsoft.com/en-us/azure/reliability/regions-list",
      },
      {
        label: "Reliability in Azure",
        href: "https://learn.microsoft.com/en-us/azure/reliability/overview",
      },
      {
        label: "Azure Storage redundancy",
        href: "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy",
      },
      {
        label: "What is Azure Resource Manager?",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview",
      },
      {
        label: "Control plane and data plane operations",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane",
      },
      {
        label: "Azure resource providers and types",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-providers-and-types",
      },
      {
        label: "Resource providers for Azure services",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-services-resource-providers",
      },
      {
        label: "Azure REST API reference",
        href: "https://learn.microsoft.com/en-us/rest/api/azure/",
      },
      {
        label: "What is Bicep?",
        href: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview",
      },
      {
        label: "How to install the Azure CLI",
        href: "https://learn.microsoft.com/en-us/cli/azure/install-azure-cli",
      },
      {
        label: "Get started with the Azure CLI",
        href: "https://learn.microsoft.com/en-us/cli/azure/get-started-with-azure-cli",
      },
      {
        label: "Sign in with the Azure CLI",
        href: "https://learn.microsoft.com/en-us/cli/azure/authenticate-azure-cli",
      },
      {
        label: "Use the Azurite emulator for local Azure Storage development",
        href: "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azurite",
      },
      {
        label: "Develop Azure Functions locally with Core Tools",
        href: "https://learn.microsoft.com/en-us/azure/azure-functions/functions-run-local",
      },
      {
        label: "Azure Service Bus emulator overview",
        href: "https://learn.microsoft.com/en-us/azure/service-bus-messaging/overview-emulator",
      },
      {
        label: "Avoid charges with your Azure free account",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/avoid-charges-free-account",
      },
      {
        label: "Explore free Azure services",
        href: "https://azure.microsoft.com/en-us/pricing/free-services",
      },
      {
        label: "Create and manage budgets",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets",
      },
      {
        label: "Overview of Cost Management",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/overview-cost-management",
      },
      {
        label: "Pricing calculator",
        href: "https://azure.microsoft.com/en-us/pricing/calculator/",
      },
      {
        label: "Azure Retail Prices REST API",
        href: "https://learn.microsoft.com/en-us/rest/api/cost-management/retail-prices/azure-retail-prices",
      },
      {
        label: "Azure SQL serverless compute tier overview",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/serverless-tier-overview",
      },
      {
        label: "Azure SQL serverless compute tier billing",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/serverless-tier-billing",
      },
      {
        label: "Azure SQL vCore purchasing model",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tiers-sql-database-vcore",
      },
      {
        label: "Hyperscale service tier",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tier-hyperscale",
      },
      {
        label: "Hyperscale secondary replicas",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tier-hyperscale-replicas",
      },
      {
        label: "Hyperscale FAQ",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tier-hyperscale-frequently-asked-questions-faq",
      },
      {
        label: "Resource limits for single databases (vCore)",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/resource-limits-vcore-single-databases",
      },
      {
        label: "Troubleshoot transient connection errors in Azure SQL",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/troubleshoot-common-connectivity-issues",
      },
      {
        label: "What are Azure reservations?",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations",
      },
      {
        label: "Prepare to buy a reservation",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/prepare-buy-reservation",
      },
      {
        label: "How a reservation discount is applied",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/reservation-discount-application",
      },
      {
        label: "How a reservation discount is applied to Azure SQL Database",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/understand-reservation-charges",
      },
      {
        label: "Reserved capacity for Azure SQL Database",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/reserved-capacity-overview",
      },
      {
        label: "Self-service exchanges and refunds for reservations",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/exchange-and-refund-azure-reservations",
      },
      {
        label: "Changes to the reservation exchange policy",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/reservation-exchange-policy-changes",
      },
      {
        label: "Reservation utilization alerts",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/reservation-utilization-alerts",
      },
      {
        label: "What are savings plans?",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/savings-plan-overview",
      },
      {
        label: "How a savings plan discount is applied",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/discount-application",
      },
      {
        label: "Decide between a savings plan and a reservation",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/decide-between-savings-plan-reservation",
      },
      {
        label: "Azure Hybrid Benefit for Azure SQL",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/azure-hybrid-benefit",
      },
      {
        label: "Cost optimization (Azure Well-Architected Framework)",
        href: "https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/",
      },
      {
        label: "View and download your Azure invoice",
        href: "https://learn.microsoft.com/en-us/azure/cost-management-billing/understand/download-azure-invoice",
      },
      {
        label: "Choose an Azure compute service",
        href: "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree",
      },
      {
        label: "Choose a data store in Azure",
        href: "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/data-store-decision-tree",
      },
      {
        label: "Asynchronous messaging options",
        href: "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/messaging",
      },
      {
        label: "Azure Application Architecture fundamentals",
        href: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
      },
    ],
  },
  {
    id: "mcp",
    group: "ai",
    name: "MCP Servers",
    blurb: "How AI agents use tools, and how to build, host and secure an MCP server in .NET.",
    order: 2.95,
    chip: { bg: "#f8e8de", fg: "#8a3b12" },
    links: [
      {
        label: "What is the Model Context Protocol (MCP)?",
        href: "https://modelcontextprotocol.io/docs/getting-started/intro",
      },
      {
        label: "MCP architecture overview",
        href: "https://modelcontextprotocol.io/docs/learn/architecture",
      },
      {
        label: "MCP specification: Prompts",
        href: "https://modelcontextprotocol.io/specification/2025-11-25/server/prompts",
      },
      {
        label: "MCP specification: Resources",
        href: "https://modelcontextprotocol.io/specification/2025-11-25/server/resources",
      },
      {
        label: "Agent Skills (open format)",
        href: "https://agentskills.io/",
      },
      {
        label: "MCP specification: Tools",
        href: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools",
      },
      {
        label: "MCP specification: Transports",
        href: "https://modelcontextprotocol.io/specification/2025-11-25/basic/transports",
      },
      {
        label: "MCP specification 2026-07-28: key changes",
        href: "https://modelcontextprotocol.io/specification/2026-07-28/changelog",
      },
      {
        label: "Announcing v2.0 of the official MCP C# SDK",
        href: "https://devblogs.microsoft.com/dotnet/announcing-v20-of-the-official-mcp-csharp-sdk/",
      },
      {
        label: "The official C# SDK for MCP (GitHub)",
        href: "https://github.com/modelcontextprotocol/csharp-sdk",
      },
      {
        label: "ModelContextProtocol package on NuGet",
        href: "https://www.nuget.org/packages/ModelContextProtocol",
      },
      {
        label: "MCP SDKs for each language",
        href: "https://modelcontextprotocol.io/docs/sdk",
      },
      {
        label: ".NET SDK overview",
        href: "https://learn.microsoft.com/en-us/dotnet/core/sdk",
      },
      {
        label: "What is NuGet and what does it do?",
        href: "https://learn.microsoft.com/en-us/nuget/what-is-nuget",
      },
      {
        label: "What happens when a NuGet package is installed?",
        href: "https://learn.microsoft.com/en-us/nuget/concepts/package-installation-process",
      },
      {
        label: "Target frameworks in SDK-style projects",
        href: "https://learn.microsoft.com/en-us/dotnet/standard/frameworks",
      },
      {
        label: ".NET and .NET Core support policy",
        href: "https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core",
      },
      {
        label: ".NET Generic Host",
        href: "https://learn.microsoft.com/en-us/dotnet/core/extensions/generic-host",
      },
      {
        label: "Add and use MCP servers in VS Code",
        href: "https://code.visualstudio.com/docs/copilot/customization/mcp-servers",
      },
      {
        label: "Custom agents in VS Code",
        href: "https://code.visualstudio.com/docs/copilot/customization/custom-agents",
      },
      {
        label: "MCP Inspector",
        href: "https://modelcontextprotocol.io/docs/tools/inspector",
      },
      {
        label: "MCP specification: Authorization",
        href: "https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization",
      },
      {
        label: "Overview of ASP.NET Core authentication",
        href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/",
      },
      {
        label: "Introduction to authorization in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/security/authorization/introduction",
      },
      {
        label: "RFC 6749: The OAuth 2.0 Authorization Framework",
        href: "https://datatracker.ietf.org/doc/html/rfc6749",
      },
      {
        label: "The OAuth 2.1 Authorization Framework (draft)",
        href: "https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/",
      },
      {
        label: "RFC 7636: Proof Key for Code Exchange (PKCE)",
        href: "https://datatracker.ietf.org/doc/html/rfc7636",
      },
      {
        label: "RFC 8414: OAuth 2.0 Authorization Server Metadata",
        href: "https://datatracker.ietf.org/doc/html/rfc8414",
      },
      {
        label: "RFC 7591: OAuth 2.0 Dynamic Client Registration",
        href: "https://datatracker.ietf.org/doc/html/rfc7591",
      },
      {
        label: "OAuth Client ID Metadata Document (draft)",
        href: "https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/",
      },
      {
        label: "RFC 9728: OAuth 2.0 Protected Resource Metadata",
        href: "https://datatracker.ietf.org/doc/html/rfc9728",
      },
      {
        label: "RFC 8707: Resource Indicators for OAuth 2.0",
        href: "https://datatracker.ietf.org/doc/html/rfc8707",
      },
      {
        label: "RFC 7519: JSON Web Token (JWT)",
        href: "https://datatracker.ietf.org/doc/html/rfc7519",
      },
      {
        label: "RFC 7517: JSON Web Key (JWK)",
        href: "https://datatracker.ietf.org/doc/html/rfc7517",
      },
      {
        label: "Introduction to JSON Web Tokens (jwt.io)",
        href: "https://jwt.io/introduction",
      },
      {
        label: "Choose an Azure compute service",
        href: "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree",
      },
      {
        label: "Azure Container Apps overview",
        href: "https://learn.microsoft.com/en-us/azure/container-apps/overview",
      },
      {
        label: "Azure Container Apps ingress",
        href: "https://learn.microsoft.com/en-us/azure/container-apps/ingress-overview",
      },
      {
        label: "Pull images in Container Apps with a managed identity",
        href: "https://learn.microsoft.com/en-us/azure/container-apps/managed-identity-image-pull",
      },
      {
        label: "az containerapp command reference",
        href: "https://learn.microsoft.com/en-us/cli/azure/containerapp",
      },
      {
        label: "App Service overview",
        href: "https://learn.microsoft.com/en-us/azure/app-service/overview",
      },
      {
        label: "MCP bindings for Azure Functions",
        href: "https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-mcp",
      },
      {
        label: "API Management key concepts",
        href: "https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts",
      },
      {
        label: "API Management tiers: feature comparison",
        href: "https://learn.microsoft.com/en-us/azure/api-management/api-management-features",
      },
      {
        label: "API Management v2 tiers",
        href: "https://learn.microsoft.com/en-us/azure/api-management/v2-service-tiers-overview",
      },
      {
        label: "Policies in API Management",
        href: "https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-policies",
      },
      {
        label: "API Management policy reference",
        href: "https://learn.microsoft.com/en-us/azure/api-management/api-management-policies",
      },
      {
        label: "Subscriptions in API Management",
        href: "https://learn.microsoft.com/en-us/azure/api-management/api-management-subscriptions",
      },
      {
        label: "Backends in API Management",
        href: "https://learn.microsoft.com/en-us/azure/api-management/backends",
      },
      {
        label: "Credential manager in API Management",
        href: "https://learn.microsoft.com/en-us/azure/api-management/credentials-overview",
      },
      {
        label: "MCP servers in API Management",
        href: "https://learn.microsoft.com/en-us/azure/api-management/mcp-server-overview",
      },
      {
        label: "Expose a REST API as an MCP server (API Management)",
        href: "https://learn.microsoft.com/en-us/azure/api-management/export-rest-mcp-server",
      },
      {
        label: "Expose an existing MCP server (API Management)",
        href: "https://learn.microsoft.com/en-us/azure/api-management/expose-existing-mcp-server",
      },
      {
        label: "Secure MCP servers in API Management",
        href: "https://learn.microsoft.com/en-us/azure/api-management/secure-mcp-servers",
      },
      {
        label: "Managed identities for Azure resources",
        href: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
      },
      {
        label: "Containerize a .NET app with dotnet publish",
        href: "https://learn.microsoft.com/en-us/dotnet/core/containers/sdk-publish",
      },
      {
        label: "ASP.NET Core behind proxy servers and load balancers",
        href: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer",
      },
      {
        label: "Filters in the MCP C# SDK",
        href: "https://github.com/modelcontextprotocol/csharp-sdk/blob/main/docs/concepts/filters.md",
      },
      {
        label: "Mapping and transforming claims in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/claims",
      },
      {
        label: "Rate limiting middleware in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit",
      },
      {
        label: "Health checks in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks",
      },
      {
        label: ".NET observability with OpenTelemetry",
        href: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/observability-with-otel",
      },
      {
        label: "Enable Azure Monitor OpenTelemetry",
        href: "https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable",
      },
      {
        label: "Azure Well-Architected Framework",
        href: "https://learn.microsoft.com/en-us/azure/well-architected/",
      },
      {
        label: "MCP specification: Pagination",
        href: "https://modelcontextprotocol.io/specification/2025-11-25/server/utilities/pagination",
      },
      {
        label: "Writing effective tools for agents",
        href: "https://www.anthropic.com/research/writing-tools-for-agents",
      },
      {
        label: "Web API design best practices",
        href: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design",
      },
      {
        label: "OWASP API Security Top 10 (2023)",
        href: "https://api-security.owasp.org/editions/2023/en/0x11-t10/",
      },
      {
        label: "OWASP API1: Broken Object Level Authorization",
        href: "https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/",
      },
      {
        label: "OWASP Top 10 for Large Language Model Applications",
        href: "https://owasp.org/projects/top-10-for-large-language-model-applications",
      },
      {
        label: "Architect multitenant solutions on Azure",
        href: "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview",
      },
      {
        label: "Multitenant SaaS database patterns",
        href: "https://learn.microsoft.com/en-us/azure/azure-sql/database/saas-tenancy-app-design-patterns",
      },
      {
        label: "Row-level security in SQL Server",
        href: "https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security",
      },
      {
        label: "Service lifetimes in .NET dependency injection",
        href: "https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes",
      },
      {
        label: "MCP security best practices",
        href: "https://modelcontextprotocol.io/docs/2025-11-25/tutorials/security/security_best_practices",
      },
      {
        label: "Protected MCP server sample (C# SDK)",
        href: "https://github.com/modelcontextprotocol/csharp-sdk/tree/main/samples/ProtectedMcpServer",
      },
      {
        label: "Authorization code flow (Microsoft identity platform)",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow",
      },
      {
        label: "Client credentials flow (Microsoft identity platform)",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow",
      },
      {
        label: "Access tokens (Microsoft identity platform)",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens",
      },
      {
        label: "Configure JWT bearer authentication in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/configure-jwt-bearer-authentication",
      },
      {
        label: "Enforce HTTPS in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/security/enforcing-ssl",
      },
      {
        label: "OAuth 2.0 and OpenID Connect protocols (Microsoft identity platform)",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols",
      },
      {
        label: "OpenID Connect on the Microsoft identity platform",
        href: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc",
      },
      {
        label: "ASP.NET Core middleware",
        href: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/",
      },
      {
        label: "Access HttpContext in ASP.NET Core",
        href: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/http-context",
      },
      {
        label: "401 Unauthorized (MDN)",
        href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401",
      },
      {
        label: "WWW-Authenticate header (MDN)",
        href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/WWW-Authenticate",
      },
    ],
  },
  {
    id: "misc",
    group: "misc",
    name: "Miscellaneous",
    blurb: "Everything else worth writing down — tools, shell, odds and ends.",
    // Deliberately last: it is the catch-all, so it should sink on a tie.
    order: 99,
    chip: { bg: "#eceaea", fg: "#4a4545" },
  },
];
