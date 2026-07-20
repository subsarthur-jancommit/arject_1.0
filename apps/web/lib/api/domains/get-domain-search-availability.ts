import { searchDomainsAvailability } from "@/lib/dynadot/search-domains";
import { prisma } from "@/lib/prisma";

export async function getDomainSearchAvailability(domain: string) {
  const domainOnArject = await prisma.domain.findUnique({
    where: {
      slug: domain,
      verified: true,
    },
  });

  if (domainOnArject) {
    return [
      {
        domain: domainOnArject.slug,
        available: false,
        premium: false,
        prices: null,
        price: null,
      },
    ];
  }

  return searchDomainsAvailability({
    domains: {
      domain0: domain,
      domain1: `get${domain}`,
      domain2: `try${domain}`,
      domain3: `use${domain}`,
    },
  });
}
