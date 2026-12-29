/**
 * The badge showing that Psychology Today has verified Julie's license. Their script fills in the
 * link just before it, so the two have to stay together, with these exact attributes.
 */
const Seal = () => (
    <>
        <a
            className="sx-verified-seal"
            href="https://www.psychologytoday.com/profile/1218038"
            aria-label="Verified by Psychology Today"
        />
        <script
            defer
            src="https://member.psychologytoday.com/verified-seal.js"
            data-badge="13"
            data-id="1218038"
            data-code="aHR0cHM6Ly93d3cucHN5Y2hvbG9neXRvZGF5LmNvbS9hcGkvdmVyaWZpZWQtc2VhbC9zZWFscy8xMy9wcm9maWxlLzEyMTgwMzg/Y2FsbGJhY2s9c3hjYWxsYmFjaw=="
        />
    </>
);

export default Seal;
