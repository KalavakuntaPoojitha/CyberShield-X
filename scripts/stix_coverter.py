#!/usr/bin/env python3
"""
stix_converter.py — Convert CyberSOC SIEM IOC export to STIX 2.1 bundle.

Usage:
    python3 stix_converter.py sample-data/sample-iocs.json output-bundle.json

Requirements:
    pip install stix2   (optional — script also works without it using raw JSON)

Author: Rishabh Sankhla | CEH v13 | CyberSOC SIEM v2.0
"""

import json
import sys
import uuid
from datetime import datetime, timezone


def make_uid(prefix="bundle"):
    return f"{prefix}--{uuid.uuid4()}"


def ioc_to_stix(ioc):
    """Convert a CyberSOC IOC dict to a STIX 2.1 object."""
    obj_id = make_uid(ioc["type"].lower().replace("/", "-"))
    base = {"spec_version": "2.1", "id": obj_id}

    if ioc["type"] == "IP":
        return {**base, "type": "ipv4-addr", "value": ioc["val"]}
    elif ioc["type"] == "Hash":
        return {**base, "type": "file", "hashes": {"MD5": ioc["val"]}, "name": f"malicious-{ioc['id']}"}
    elif ioc["type"] == "Domain":
        return {**base, "type": "domain-name", "value": ioc["val"]}
    elif ioc["type"] == "URL":
        return {**base, "type": "url", "value": ioc["val"]}
    elif ioc["type"] == "Email":
        return {**base, "type": "email-addr", "value": ioc["val"]}
    else:
        return None


def convert(input_path, output_path, confidence_filter=None):
    with open(input_path) as f:
        data = json.load(f)

    iocs = data.get("iocs", [])
    if confidence_filter:
        allowed = {"h": ["High"], "hm": ["High", "Medium"], "all": ["High", "Medium", "Low"]}
        allowed_conf = allowed.get(confidence_filter, ["High", "Medium", "Low"])
        iocs = [i for i in iocs if i.get("conf") in allowed_conf]

    now = datetime.now(timezone.utc).isoformat()
    objects = []

    # Producer identity
    objects.append({
        "type": "identity",
        "id": make_uid("identity"),
        "spec_version": "2.1",
        "name": data.get("analyst", "CyberSOC SIEM v2.0"),
        "identity_class": "system",
        "created": now,
        "modified": now,
    })

    for ioc in iocs:
        obj = ioc_to_stix(ioc)
        if obj:
            objects.append(obj)

    bundle = {
        "type": "bundle",
        "id": make_uid("bundle"),
        "spec_version": "2.1",
        "created": now,
        "objects": objects,
    }

    with open(output_path, "w") as f:
        json.dump(bundle, f, indent=2)

    print(f"STIX 2.1 bundle written to: {output_path}")
    print(f"Objects: {len(objects)} ({len(objects)-1} indicators + 1 identity)")
    return bundle


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)

    input_path = sys.argv[1]
    output_path = sys.argv[2]
    conf_filter = sys.argv[3] if len(sys.argv) > 3 else "all"

    convert(input_path, output_path, conf_filter)
