package in.teja.security;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String SECRET_KEY;

    // =========================
    // SIGNING KEY
    // =========================
    private Key getSigningKey() {
        Key key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));
        System.out.println("SOP => SECRET KEY LENGTH: " + SECRET_KEY.length());
        return key;
    }

    // =========================
    // EXTRACT ALL CLAIMS
    // =========================
    private Claims extractAllClaims(String token) {
        try {
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();

            System.out.println("SOP => TOKEN PARSED SUCCESSFULLY ✔");
            System.out.println("SOP => SUBJECT: " + claims.getSubject());
            System.out.println("SOP => ROLE: " + claims.get("role"));
            System.out.println("SOP => USER_ID: " + claims.get("userId"));
            System.out.println("SOP => EXPIRATION: " + claims.getExpiration());

            return claims;

        } catch (Exception e) {
            System.out.println("SOP => JWT PARSE ERROR ❌: " + e.getMessage());
            throw e;
        }
    }

    // =========================
    // EMAIL / SUBJECT
    // =========================
    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    // =========================
    // ROLE
    // =========================
    public String extractRole(String token) {
        return extractAllClaims(token).get("role", String.class);
    }

    // =========================
    // USER ID
    // =========================
    public Long extractUserId(String token) {
        return extractAllClaims(token).get("userId", Long.class);
    }

    // =========================
    // EXPIRY CHECK
    // =========================
    public boolean isTokenExpired(String token) {
        Date expiration = extractAllClaims(token).getExpiration();

        System.out.println("SOP => TOKEN EXPIRY CHECK");
        System.out.println("SOP => EXP: " + expiration);
        System.out.println("SOP => NOW: " + new Date());

        return expiration.before(new Date());
    }

    // =========================
    // VALIDATION
    // =========================
    public boolean isTokenValid(String token) {
        try {
            System.out.println("SOP => VALIDATING TOKEN...");
            extractAllClaims(token);

            boolean expired = isTokenExpired(token);

            System.out.println("SOP => EXPIRED? " + expired);

            return !expired;

        } catch (Exception e) {
            System.out.println("SOP => TOKEN INVALID ❌: " + e.getMessage());
            return false;
        }
    }
}