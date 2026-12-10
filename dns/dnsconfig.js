var REG_OVH = NewRegistrar("ovh");
var DSP_CF = NewDnsProvider("cloudflare");

DEFAULTS(
  CF_PROXY_DEFAULT_OFF
);

var CF_PROXY_ON = {
    "cloudflare_proxy": "on"
};
var CF_PROXY_FULL = {
    "cloudflare_proxy": "full"
};

var GITHUB_PAGES_IPV4S = [
    "185.199.108.153",
    "185.199.109.153",
    "185.199.110.153",
    "185.199.111.153"
];
var GITHUB_PAGES_IPV6S = [
    "2606:50c0:8000::153",
    "2606:50c0:8001::153",
    "2606:50c0:8002::153",
    "2606:50c0:8003::153"
];

D("hackebein.dev", REG_OVH, DnsProvider(DSP_CF),
    DefaultTTL(1),
    // email
    MX("@", 1, "hosted.mailcow.de."),
    TXT("@", "v=spf1 mx ~all"),
    TXT("@", "mailcow"),

    TXT("_github-pages-challenge-hackebein", "629cf02ee13c9ce5859c79bd1a1ca8"),
    
    // hackebein.dev, www.hackebein.dev
    GITHUB_PAGES_IPV4S.map(function(ip) { return A("@", ip); }),
    //GITHUB_PAGES_IPV4S.map(function(ip) { return A("www", ip); }),
    GITHUB_PAGES_IPV6S.map(function(ip) { return AAAA("@", ip); }),
    //GITHUB_PAGES_IPV6S.map(function(ip) { return AAAA("www", ip); }),
    CNAME("www", "hackebein.github.io."),

    // Managed VPMM listing and Account ownership proof.
    CNAME("vpm", "listings.vpmm.dev.", TTL(120)),
    TXT("_vpmm.vpm", "vpmm-site=9b9bedf7-3695-494f-9c4b-1a1e78f564e1", TTL(120)),

    // vpmm.hackebein.dev redirect to vpmm.dev
    A("vpmm", "192.0.2.1", CF_PROXY_ON),
END);
