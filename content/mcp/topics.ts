export type Topic = {
  id: string;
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
    name: "C#",
    blurb: "Language semantics — memory, async, immutability.",
    order: 1,
    chip: { bg: "#ede4f2", fg: "#5a1c6b" },
  },
  {
    id: "csharp-14",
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
    name: ".NET",
    blurb: "ASP.NET, EF Core and the Azure pieces around them.",
    order: 2,
    chip: { bg: "#e6e3f6", fg: "#3f2199" },
  },
  {
    id: "docker",
    name: "Docker",
    blurb: "Images, layers, Compose and the .NET build story.",
    order: 3,
    chip: { bg: "#e2e9f7", fg: "#14479e" },
  },
  {
    id: "database",
    name: "Database",
    blurb: "Database in depth with Entity Framework Core and SQL Server.",
    order: 4,
    chip: { bg: "#f7ecdb", fg: "#8a5400" },
  },
  {
    id: "networking",
    name: "Networking",
    blurb: "What happens between a request and a response.",
    order: 5,
    chip: { bg: "#e0efeb", fg: "#0b5a4e" },
    links: [
      {
        label: "Networking Fundamentals: How data moves through the Internet",
        href: "https://www.practicalnetworking.net/index/networking-fundamentals-how-data-moves-through-the-internet/",
      },
      {
        label: "Why do we need the MAC address when the IP can serve its purpose?",
        href: "https://www.quora.com/Why-do-we-need-the-MAC-address-when-the-IP-can-serve-its-purpose-In-LANs-that-don-t-have-routers-why-do-we-need-to-assign-IPs-that-arent-MAC-sufficient-locally",
      }
    ],
  },
  {
    id: "system-design",
    name: "System design",
    blurb: "Boundaries, messaging and failure modes.",
    order: 6,
    chip: { bg: "#f6e6e4", fg: "#8d3230" },
  },
  {
    id: "dotnet-web-api",
    name: ".NET Web API",
    blurb: "Building HTTP APIs — routing, binding, middleware, auth.",
    order: 2.5,
    chip: { bg: "#e4e7f7", fg: "#26307a" },
  },
  {
    id: "dotnet-inside",
    name: ".NET Inside",
    blurb: "The runtime underneath — CLR, GC, assemblies, hosting.",
    order: .5,
    chip: { bg: "#e4efe0", fg: "#2f5720" },
  },
  {
    id: "csharp-collections",
    name: "C# Collections",
    blurb: "Iteration from first principles — foreach, yield, LINQ, laziness.",
    order: 1.6,
    chip: { bg: "#fae9ec", fg: "#9b1c3d" },
  },
  {
    id: "csharp-concurrency",
    name: "Concurrency in C#",
    blurb: "Threads, tasks, async and locks — and what actually runs at the same time.",
    order: 1.3,
    chip: { bg: "#ebeedd", fg: "#4f5a17" },
  },
  {
    id: "design-patterns",
    name: "Design Patterns",
    blurb: "The classic patterns, in C# — and when not to reach for them.",
    order: 1.4,
    chip: { bg: "#f2e9df", fg: "#7a4a1c" },
  },
  {
    id: "dotnet-io",
    name: ".NET I/O",
    blurb: "Files, streams, and everything that crosses a process boundary.",
    order: 2.6,
    chip: { bg: "#eae6f0", fg: "#4c3470" },
  },
  {
    id: "jwt",
    name: "JWT",
    blurb: "What is actually in a token, and what signing does and does not prove.",
    order: 2.9,
    chip: { bg: "#f2ead9", fg: "#6b4a05" },
  },
  {
    id: "azure-identity",
    name: "Azure Identity",
    blurb: "Who is calling, and how the token proving it gets there.",
    order: 2.8,
    chip: { bg: "#e3eef0", fg: "#0e5566" },
  },
  {
    id: "azure-queue-storage",
    name: "Azure Queue Storage",
    blurb: "Messages, visibility timeouts and at-least-once delivery.",
    order: 2.7,
    chip: { bg: "#e0edf7", fg: "#0f5a86" },
  },
  {
    id: "azure-fundamentals",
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
    ],
  },
  {
    id: "misc",
    name: "Miscellaneous",
    blurb: "Everything else worth writing down — tools, shell, odds and ends.",
    // Deliberately last: it is the catch-all, so it should sink on a tie.
    order: 99,
    chip: { bg: "#eceaea", fg: "#4a4545" },
  },
];
