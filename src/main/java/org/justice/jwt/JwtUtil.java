package org.justice.jwt;

import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;

@Component
public class JwtUtil {
    private final String SECRET = "a497dc78341b9291777651e300f561933ec33d16667dbf7a3d7bcbb4d28b5c85a674e0437b73a136e30726a9594403cb63a93f822b8e0701bc387c7c3d8d41487c67cdf43a0737f54cadd528c9aac791c7617550b4acb8e271a14704306d256e90922a9f99014744cb5339c6f347b833cbaad559e4032c5743a8db5615d7daaaa388e0daa444da27ce9a55ecf3d1c9ecad0c80a626a58e5505ff51209ba8e616f2621997f28304f5eca0f45c78bd96f9644beb9a5e763b20d84f051515b9e7b531b45a52e0bda43869da382e5c60adff00ed1cd0ab89b1e959a07f0f1286558d95e93b6f52c251493568d27b13d6f7720f6e030878ef30e5a792e447e2e82652";

    public String generateToken(String username) {
        return Jwts.builder()
                .setSubject(username)
                .setIssuedAt(new Date())
                .setExpiration(Date.from(Instant.now().plus(1, ChronoUnit.DAYS)))
                .signWith(Keys.hmacShaKeyFor(SECRET.getBytes()), SignatureAlgorithm.HS256)
                .compact();
    }

    public String extractUsername(String token) {
        return Jwts.parserBuilder().setSigningKey(SECRET.getBytes()).build()
                .parseClaimsJws(token).getBody().getSubject();
    }
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder()
                    .setSigningKey(SECRET.getBytes())
                    .build()
                    .parseClaimsJws(token);
            return true;
        } catch (JwtException e) {
            return false;
        }
    }


    public String getUsernameFromToken(String token) {
        return extractUsername(token);
    }

}
